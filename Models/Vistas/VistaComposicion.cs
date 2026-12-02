using System.ComponentModel.DataAnnotations;

namespace Productos.Models
{
    public class VistaComposicion
    {
        
        public int MaterialId {get; set;}
        public int ProductoId {get; set;}
        public int Cantidad {get;set;}
        public decimal PrecioCostoUnitario {get; set;}
        public virtual Material? Material {get; set;} 
        public virtual Producto? Producto {get; set;}
        
    }
}