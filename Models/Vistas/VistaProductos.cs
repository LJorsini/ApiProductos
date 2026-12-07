namespace Productos.Models
{
    public class VistaProductos
    {
        public int ProductoId {get; set;}
        public string Descripcion {get; set;}
        public decimal CostoTotal {get; set;}
        public decimal PorcentajeGanancia {get; set;}
        public decimal PrecioVenta {get; set;}
        public bool Eliminado {get; set;} = false;
    }
}