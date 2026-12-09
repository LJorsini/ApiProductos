using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Productos.Models;

[Route("api/[controller]")]
[ApiController]

public class MaterialesController : Controller
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly ApplicationDbContext _context;

    public MaterialesController(UserManager<ApplicationUser> userManager, ApplicationDbContext context)
    {
        _context = context;
        _userManager = userManager;
    }

    [HttpGet]

    public async Task<ActionResult<IEnumerable<VistaMateriales>>> GetMateriales()
    {
        List<VistaMateriales> listaMateriales = new List<VistaMateriales>();

        var materiales = await _context.Materiales
                               .Include(r => r.Rubro)
                               .Where(m => m.Eliminado == false)
                               .OrderBy(m => m.Descripcion)
                               .ToListAsync();

        foreach (var material in materiales)
        {
            var vistaMaterial = new VistaMateriales
            {
                MaterialId = material.MaterialId,
                Descripcion = material.Descripcion,
                RubroId = material.RubroId,
                NombreRubro = material.Rubro.Nombre,
                PrecioCosto = material.PrecioCosto,
                

            };

            listaMateriales.Add(vistaMaterial);
        }
        return Ok(listaMateriales);
    } 

    [HttpGet("{id}")]

    public async Task<ActionResult> GetMaterial(int id)
    {
        var materialExiste = await _context.Materiales
                             .Include(m => m.Rubro)
                             .FirstOrDefaultAsync(m => m.MaterialId == id);

        if(materialExiste == null)
        {
            return NotFound();
        }

        var mostrarMaterial = new VistaMateriales
        {
                MaterialId = materialExiste.MaterialId,
                Descripcion = materialExiste.Descripcion,
                RubroId = materialExiste.RubroId,
                NombreRubro = materialExiste.Rubro.Nombre,
                PrecioCosto = materialExiste.PrecioCosto,
        };


        return Ok(mostrarMaterial);
    }

    [HttpPost]

    public async Task<ActionResult> CargarMaterial(Material material)
    
    {
        var materialExiste = await _context.Materiales.AnyAsync(d => d.Descripcion == material.Descripcion);

        if(materialExiste)
        {
            return Conflict(new { mensaje = "El material ya esta cargado" });
        }

        var nuevoMaterial = new Material
        {
            Descripcion = material.Descripcion,
            RubroId = material.RubroId,
            PrecioCosto = material.PrecioCosto,

        };

        _context.Add(nuevoMaterial);
        await _context.SaveChangesAsync();

        return Ok();
    }

    [HttpPut("{id}")]

    public async Task<ActionResult> EditarRubro(int id, Material material)
    {

        var materiaExiste = await _context.Materiales
                            .FirstOrDefaultAsync(i => i.MaterialId == id);

        if(materiaExiste == null)
        {
             return NotFound();
        }

        materiaExiste.Descripcion = material.Descripcion;
        materiaExiste.RubroId = material.RubroId;
        materiaExiste.PrecioCosto = material.PrecioCosto;

        var composiciones = await _context.MaterialesProductos
                            .Where(m => m.MaterialId == id)
                            .ToListAsync();

        foreach (var mp in composiciones)
        {
            mp.PrecioCostoUnitario = materiaExiste.PrecioCosto;
            mp.Subtotal = mp.Cantidad * mp.PrecioCostoUnitario;
        }

        // Recalcular los productos afectados
        var productoIds = composiciones.Select(mp => mp.ProductoId).Distinct().ToList();

        var productos = await _context.Productos
            .Include(p => p.Materiales)
            .Where(p => productoIds.Contains(p.ProductoId))
            .ToListAsync();

        foreach (var p in productos)
        {
            p.CostoTotal = p.Materiales.Sum(mp => mp.Subtotal);
            p.PrecioVenta = p.CostoTotal * (1 + p.PorcentajeGanancia / 100);
        }

        await _context.SaveChangesAsync();
        return Ok();

    }



    [HttpDelete("{id}")]

    public async Task<ActionResult> DeleteMAterial(int id)
    {
        var material = await _context.Materiales
                       .FirstOrDefaultAsync(m => m.MaterialId == id);

        if(material == null)
        {
            return BadRequest("El material no existe");
        };

        var materialExisteEnProducto = await _context.MaterialesProductos
                                       .AnyAsync(m => m.MaterialId == id);

        if(materialExisteEnProducto)
        {
            return BadRequest("El material existe en una composicion actual");
        }

        material.Eliminado = true;
        await _context.SaveChangesAsync();


        return Ok();
    }
}