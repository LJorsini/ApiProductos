namespace Productos.Models
{
    public class VistaMateriales
    {
        public int MaterialId {get; set;}
        public string Descripcion {get; set;}
        public int RubroId {get; set;}
        public string NombreRubro {get; set;}
        public decimal PrecioCosto {get; set;}
        public bool Eliminado {get; set;} = false;
    }
}