using System.ComponentModel.DataAnnotations;

namespace Productos.Models
{
    public class Producto
    {
        [Key]
        public int ProductoId {get; set;}
        public string Descripcion {get; set;}
        public decimal CostoTotal {get; set;}
        public decimal PorcentajeGanancia {get; set;}
        public decimal PrecioVenta {get; set;}
        public bool Eliminado {get; set;} = false;
        public virtual ICollection<MaterialProducto>? Materiales {get; set;}
        
    }
}