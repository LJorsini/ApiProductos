using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.VisualBasic;
using Productos.Models;

[Route("api/[controller]")]
[ApiController]

public class ComposicionController : Controller
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly ApplicationDbContext _context;

    public ComposicionController(UserManager<ApplicationUser> userManager, ApplicationDbContext context)
    {
        _context = context;
        _userManager = userManager;
    }

    [HttpGet("{id}")]

    public async Task<ActionResult> GetComposicionProducto(int id)
    {
        var productoExiste = await _context.Productos
                             .Include(m => m.Materiales)
                             .FirstOrDefaultAsync(i => i.ProductoId == id);
        
        if(productoExiste == null)
        {
            return BadRequest("El producto no existe");
        }

    var listadoComposicion = await _context.MaterialesProductos
                  .Include(p => p.Producto)
                  .Include(m => m.Material)
                  .Where(i => i.ProductoId == id)
                  .ToListAsync();

    List<VistaComposicion> listaComposicion = new List<VistaComposicion>();

    foreach (var itemComposicion in listadoComposicion)
    {
        var mostrarListado = new VistaComposicion
        {
            MaterialProducto = itemComposicion.MaterialProductoId,
            MaterialId = itemComposicion.MaterialId,
            NombreMaterial = itemComposicion.Material.Descripcion,
            ProductoId = itemComposicion.ProductoId,
            NombreProducto = itemComposicion.Producto.Descripcion,
            Cantidad = itemComposicion.Cantidad,
            PrecioCostoUnitario = itemComposicion.PrecioCostoUnitario,
            Subtotal = itemComposicion.Subtotal
        };

    listaComposicion.Add(mostrarListado);
    }

    
    
    

       /*  return Ok(listaComposicion); */

       return Ok(new  {
            ProductoId = productoExiste.ProductoId,
            NombreProducto = productoExiste.Descripcion,
            Materiales = listaComposicion,


        });

        
    }

    [HttpPost("{id}")]

    public async Task<ActionResult<IEnumerable<VistaComposicion>>> ComposicionProducto(int id, MaterialProducto composicion)
    {

        var producto = await _context.Productos
                        .Include(m => m.Materiales)
                        .FirstOrDefaultAsync(p => p.ProductoId == id);

        if(producto == null)
        {
            return NotFound("El producto no existe");
        }

        var material = await _context.Materiales
                        .FirstOrDefaultAsync(m => m.MaterialId == composicion.MaterialId);

        if(material == null)
        {
            return NotFound("El material no existe");
        }

        if(producto.Materiales.Any(m => m.MaterialId == composicion.MaterialId))
        {
            return Conflict("El material ya existe en el producto");
        }

        var nuevoMaterial = new MaterialProducto
        {
            MaterialId = composicion.MaterialId,
            ProductoId = id,
            Cantidad = composicion.Cantidad,
            PrecioCostoUnitario = material.PrecioCosto,
            Subtotal = material.PrecioCosto * composicion.Cantidad
        }; 

        var costoMaterialAgregado = material.PrecioCosto * composicion.Cantidad;
        
        producto.CostoTotal += costoMaterialAgregado;

        _context.Add(nuevoMaterial);
        
        await _context.SaveChangesAsync();

         
        return Ok();
    }

    [HttpDelete("{id}")]

    public async Task<ActionResult> EliminarMaterial(int id)
    {

        var composicion = await _context.MaterialesProductos
                       .FirstOrDefaultAsync(m => m.MaterialProductoId == id);

        if(composicion == null)
        {
            return NotFound("El material no existe");
        }

        var producto = await _context.Productos
                       .FirstOrDefaultAsync(p => p.ProductoId == composicion.ProductoId);

        if(composicion == null)
        {
            return NotFound("El Producto no existe");
        }
       
        _context.MaterialesProductos.Remove(composicion);

        var recalculoCostoTotal = await _context.MaterialesProductos
                                  .Include(m => m.Material)
                                  .Where(m => m.ProductoId == producto.ProductoId && m.MaterialProductoId != id)
                                  .ToListAsync();

        producto.CostoTotal = recalculoCostoTotal.Sum(m => m.Material.PrecioCosto * m.Cantidad);
         
        await _context.SaveChangesAsync();
        return Ok();
    }



    
}