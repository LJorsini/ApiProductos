using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Productos.Models;

[Route("api/[controller]")]
[ApiController]


public class ProductosController : Controller
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly ApplicationDbContext _context;

    public ProductosController(UserManager<ApplicationUser> userManager, ApplicationDbContext context)
    {
        _context = context;
        _userManager = userManager;
    }

    [HttpGet]

    public async Task<ActionResult<IEnumerable<VistaProductos>>> GetProductos()
    {

        List<VistaProductos> vistaProductos = new List<VistaProductos>();

        var productos = await _context.Productos
                        .Where(p => p.Eliminado == false)
                        .OrderByDescending(n => n.Descripcion)
                        .ToListAsync();

        foreach (var producto in productos)
        {
            var vistaProducto = new VistaProductos
            {
                ProductoId = producto.ProductoId,
                Descripcion = producto.Descripcion,
                CostoTotal = producto.CostoTotal,
                PorcentajeGanancia = producto.PorcentajeGanancia,
                PrecioVenta = producto.PrecioVenta,
                Eliminado = producto.Eliminado,
            };

            vistaProductos.Add(vistaProducto);
        }
        return Ok(vistaProductos); 
    }

    [HttpGet("{id}")]

    public async Task<ActionResult> GetProducto(int id)
    {
        var productoExiste = await _context.Productos
                                   .FirstOrDefaultAsync(p => p.ProductoId == id);

        if(productoExiste == null)
        {
            return NotFound();
        };

        var mostrarProducto = new VistaProductos
        {
            ProductoId = productoExiste.ProductoId,
            Descripcion = productoExiste.Descripcion,
            CostoTotal = productoExiste.CostoTotal,
            PorcentajeGanancia = productoExiste.PorcentajeGanancia,
            PrecioVenta = productoExiste.PrecioVenta,
        };
        return Ok(mostrarProducto);
    }

    [HttpPost]

    public async Task<ActionResult> CrearProducto(Producto producto)
    {
        var productoExiste = await _context.Productos.AnyAsync(p => p.Descripcion == producto.Descripcion);

        if(productoExiste)
        {
            return Conflict(new { mensaje = "El producto ya existe" });
        }

        var nuevoProducto = new Producto
        {
            Descripcion = producto.Descripcion,
        };

        _context.Productos.Add(nuevoProducto);
        await _context.SaveChangesAsync();
        return Ok();
    }

    [HttpPut("{id}")]

    public async Task<ActionResult> EditarProducto(int id, Producto producto)
    {
        var productoExiste = await _context.Productos
                             .FirstOrDefaultAsync(p => p.ProductoId == id);

        if(productoExiste == null)
        {
            return NotFound();
        };

        var productoDuplicado = await _context.Productos        
                                .AnyAsync(p => p.Descripcion == producto.Descripcion && p.ProductoId != id);

         if(productoDuplicado == true)
        {
             return Conflict(new { mensaje = "El rubro ya existe" });
        };

        productoExiste.Descripcion = producto.Descripcion;
        productoExiste.PorcentajeGanancia = producto.PorcentajeGanancia;
        productoExiste.PrecioVenta = producto.PrecioVenta;

        await _context.SaveChangesAsync();
        
        return Ok();
    }

    [HttpDelete("{id}")]

    public async Task<ActionResult> DeleteProducto(int id)
    {

        var productoExiste = await _context.Productos
                             .FirstOrDefaultAsync(p => p.ProductoId == id);

        if(productoExiste == null)
        {
            return NotFound("El producto no existe");
        }

        var productoComposicion = await _context.MaterialesProductos
                                  .Where(m => m.ProductoId == id)
                                  .ToListAsync();

        _context.MaterialesProductos.RemoveRange(productoComposicion);
        productoExiste.Eliminado = true;


        await _context.SaveChangesAsync();
        return Ok();
    }
}