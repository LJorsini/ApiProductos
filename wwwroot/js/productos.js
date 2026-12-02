async function TraerProductos ()
{

    const authHeaders = () => ({
        "Content-Type": "application/json",
        "Authorization": `Bearer ${getToken()}`
    });

    try {
        const respuesta = await fetch(`${linkApi}/productos`, {
        method: "GET",
        header: authHeaders(),
    });

     if(!respuesta.ok)
        {
            Swal.fire({
             icon: "error",
             title: "Oops...",
             text: "Error al obtener los productos",
             });
             return;
        }

        const productos = await respuesta.json();
        console.log(productos)

        $("#modalProducto").modal("hide");

        const tbodyProductos = document.getElementById("tbodyProductos");
        tbodyProductos.innerHTML = "";

        if(productos.length === 0)
        {
            tbodyProductos.innerHTML = "No existen productos"
            return;
        }

        productos.forEach(producto => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${producto.descripcion}</td>
                <td>
                    <button class="btn btn-primary" onclick="AbrirModalEditar(${producto.productoId})">Editar</button>   
                </td>
                <td>
                    <button class="btn btn-primary" onclick="DeshabilitarProducto(${producto.productoId})">Deshabilitar</button>
                </td>
                <td>
                    <button class="btn btn-primary" onclick="AbrirModalComposicion(${producto.productoId})">Composicion</button>
                </td>
            `

            tbodyProductos.appendChild(tr);
        });


    } catch (error) {
        console.error(error);
    }
}

function CargarEditarProductos() 
{
   
    let id = document.getElementById("productoId").value;
    console.log(id)

    if(id == 0)
    {
        CargarProducto();
    } else {
        EditarProducto(id);
    }
}

async function CargarProducto()
{

    const authHeaders = () => ({
        "Content-Type": "application/json",
        "Authorization": `Bearer ${getToken()}`
    });
    document.getElementById("errorDescripcion").innerHTML = "";


    let productoId = document.getElementById("productoId").value;
    let descripcion = document.getElementById("descripcion").value.trim();

    let campovacio = true;

    if(!descripcion)
    {
        document.getElementById("errorDescripcion").innerHTML = "Falta la descripcion";
        campovacio = false
    }

    if(campovacio == false)
    {
        return
    }

    const producto = {
        Descripcion: descripcion,
    };

    const result = await Swal.fire({
                   title: "¿Desea crear el producto?",
                   showCancelButton: true,
                   confirmButtonText: "CREAR",
        });

    if(!result.isConfirmed)
    {
        return;
    }

    try {

        const respuesta = await fetch(`${linkApi}/productos`, {
            method:"POST",
            headers: authHeaders(),
            body: JSON.stringify(producto),
        })

        if(!respuesta.ok)
        {
            Swal.fire({
             icon: "error",
             title: "Oops...",
             text: "Error al crear el producto",
             });
             return;
        };

        /* const producto = await respuesta.json(); */
        await Swal.fire("!Producto Creado!", "", "success")

        TraerProductos();

    } catch (error) {
        console.error(error);
    }
    console.log("Funciona")
}

async function EditarProducto ()
{
    document.getElementById("errorDescripcion").innerHTML = "";


    let productoId = document.getElementById("productoId").value;
    let descripcion = document.getElementById("descripcion").value.trim();

    let campovacio = true;

    if(!descripcion)
    {
        document.getElementById("errorDescripcion").innerHTML = "Falta la descripcion";
        campovacio = false
    }

    if(campovacio == false)
    {
        return
    }

    const producto = {
        ProductoId: productoId,
        Descripcion: descripcion,
    };

    const result = await Swal.fire({
                   title: "¿Desea editar el producto?",
                   showCancelButton: true,
                   confirmButtonText: "CREAR",
        });

    if(!result.isConfirmed)
    {
        return;
    }

    try {
        const respuesta = await fetch(`${linkApi}/productos/${productoId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify(producto),
    });

    if(!respuesta.ok)
        {
            Swal.fire({
             icon: "error",
             title: "Oops...",
             text: "Error al crear el producto",
             });
             return;
        };

     await Swal.fire("!Producto editado!", "", "success")

    TraerProductos();


    } catch (error) {
        console.error(error);
    }
    


}

async function AbrirModalEditar(productoId)
{
    $("#modalProducto").modal("show");

    try {
        const respuesta = await fetch(`${linkApi}/productos/${productoId}`,{
            method: "GET",
            headers: { "Content-Type": "application/json"},

        });

        if(!respuesta.ok)
        {
            Swal.fire({
             icon: "error",
             title: "Oops...",
             text: "Error al obtener los productos",
             });
             return;
        }

        const producto = await respuesta.json();

        document.getElementById("productoId").value = producto.productoId;
        document.getElementById("descripcion").value = producto.descripcion;

        console.log(producto);
    } catch (error) {
        Swal.fire("Error", "No se pudo crear el producto", "error");
    }
}

async function AbrirModalComposicion(productoId)
{
    $("#modalComposicion").modal("show");

    document.getElementById("productoIdComposicion").value = productoId;

    try {
        const respuesta = await fetch(`${linkApi}/materiales`, {
            method: "GET",
            headers: { "Content-Type": "application/json"},

        });

        if(!respuesta.ok)
        {
             Swal.fire({
             icon: "error",
             title: "Oops...",
             text: "Error al obtener los materiales",
             });
             return;
        };

        const materiales = await respuesta.json();
        console.log(materiales);

        const selectMaterial = document.getElementById("selectMaterial");
        selectMaterial.innerHTML = "";

        let opciones = `<option value="" >-- Seleccione el material a usar --</option>`

        materiales.forEach(material => {
            opciones += `
                        <option value="${material.materialId}">${material.descripcion}</option>
            `
            
        });

        selectMaterial.innerHTML = opciones;
    } catch (error) {
        Swal.fire("Error", "No se pudo obtener los materiales", "error");
        console.error(error);
    }
}

async function AgregarMaterial()
{
    document.getElementById("errorMaterial").innerHTML = "";
    document.getElementById("errorCantidad").innerHTML = "";

    let productoId = document.getElementById("productoIdComposicion").value;
    let materialId = document.getElementById("selectMaterial").value;
    let cantidad = document.getElementById("cantidad").value;

    var campovacio = true;

    if(!materialId)
    {
        document.getElementById("errorMaterial").innerHTML = "Selecciones el material";
        campovacio = false
    }

    if(!cantidad)
    {
        document.getElementById("errorCantidad").innerHTML = "Seleccione la cantidad";
        campovacio = false
    }

    if(campovacio == false)
    {
        return
    }

    const pruducto =  {
        ProductoId: productoId,
        MaterialId: materialId,
        Cantidad: cantidad,
    }

    console.log(pruducto)

    const result = await Swal.fire({
                   title: "¿Desea agregar el material?",
                   showCancelButton: true,
                   confirmButtonText: "AGREGAR",
        });

    if(!result.isConfirmed)
    {
        return;
    }

    try {
        const respuesta = await fetch(`${linkApi}/composicion/${productoId}`, {
            method: "POST",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify(pruducto),

        })

        if (!respuesta.ok) {
        const dataError = await respuesta.json();
        console.log(dataError);
        Swal.fire({
        icon: "error",
        title: "Oops...",
        text: dataError.mensaje || "Error al cargar el material",
        });
            return;
        }


        
    } catch (error) {
        
    }
}

function LimpiarModal ()
{
    document.getElementById("productoId").value = 0;
    document.getElementById("descripcion").value = "";
    
    
}

function LimpiarModalComposicion ()
{
    document.getElementById("productoIdComposicion").value = 0;
    document.getElementById("selectMaterial").value = "";
    document.getElementById("cantidad").value = 0;
}
//Limpiar modal
document.getElementById("modalProducto").addEventListener("hidden.bs.modal", function () {
    LimpiarModal();
});

//Limpiar modal composicion
document.getElementById("modalComposicion").addEventListener("hidden.bs.modal", function () {
    LimpiarModalComposicion();
});

//Hacer todos los imput en mayuscula
document.querySelectorAll(".mayuscula").forEach(input => {
    input.addEventListener("input", function () {
        this.value = this.value.toUpperCase();
    });
});

TraerProductos ()