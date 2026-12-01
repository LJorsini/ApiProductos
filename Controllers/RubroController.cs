using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Productos.Models;

[Route("api/[controller]")]
[ApiController]

public class RubroController : Controller
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly ApplicationDbContext _context;

    public RubroController(UserManager<ApplicationUser> userManager, ApplicationDbContext context)
    {
        _context = context;
        _userManager = userManager;
    }

    [HttpGet]

    public async Task<ActionResult<IEnumerable<VistaRubros>>> GetRubros ()
    {

        List<VistaRubros> vistaRubros = new List<VistaRubros>();

        var rubros = await _context.Rubros.OrderByDescending(r => r.Nombre).ToListAsync();

        foreach (var rubro in rubros)
        {
            var mostrarRubro = new VistaRubros
            {
                RubroId = rubro.RubroId,
                Nombre = rubro.Nombre,
                Eliminado = rubro.Eliminado,
            };

            vistaRubros.Add(mostrarRubro);
        };
        return Ok(vistaRubros);
    }

    [HttpGet("{id}")]

    public async Task<ActionResult<IEnumerable<VistaRubros>>> ObtenerRubro(int id)
    {
        var rubroExiste = await _context.Rubros.Where(r => r.RubroId == id).FirstOrDefaultAsync();

        if(rubroExiste == null)
        {
            return NotFound();
        }

        var rubro = new VistaRubros
        {
            RubroId = rubroExiste.RubroId,
            Nombre = rubroExiste.Nombre
        };

         
        return Ok(rubro);
    }

    [HttpPost]

    public async Task<ActionResult> CrearRubro(Rubro rubro)
    {

        

        var rubroExiste = await _context.Rubros.AnyAsync(n => n.Nombre == rubro.Nombre);

        if(rubroExiste)
        {
            return Conflict(new { mensaje = "El rubro ya existe" });
        }

        var nuevoRubro = new Rubro
            {
                Nombre = rubro.Nombre,
            };

            _context.Rubros.Add(nuevoRubro);
            await _context.SaveChangesAsync();


        return Ok();
    }

    [HttpPut("{id}")]

    public async Task<ActionResult> EditarRubro(int id, Rubro rubro)
    {
        var rubroExiste = await _context.Rubros.FirstOrDefaultAsync(r => r.RubroId == id);

        if(rubroExiste == null)
        {
            return NotFound();
        }

        var rubroDuplicado = await _context.Rubros.AnyAsync(r => r.Nombre == rubro.Nombre && r.RubroId != id);

        if(rubroDuplicado == true)
        {
            return Conflict(new { mensaje = "El rubro ya existe" });
        }



        rubroExiste.Nombre = rubro.Nombre;

        await _context.SaveChangesAsync();

        return Ok();
    }
}