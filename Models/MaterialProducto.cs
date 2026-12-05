using System.ComponentModel.DataAnnotations;

namespace Productos.Models
{
    public class MaterialProducto
    {
        [Key]
        public int MaterialProductoId {get; set;}
        public int MaterialId {get; set;}
        public int ProductoId {get; set;}
        public int Cantidad {get;set;}
        public decimal PrecioCostoUnitario {get; set;}
        public decimal Subtotal {get; set;}
        public virtual Material? Material {get; set;} 
        public virtual Producto? Producto {get; set;}
        
    }
}