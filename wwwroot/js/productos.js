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
                    <button class="btn btn-primary" onclick="EliminarProducto(${producto.productoId})">Eliminar</button>
                </td>
                <td>
                    <button class="btn btn-primary" onclick="AbrirModalComposicion(${producto.productoId})">Composicion</button>
                </td>
                <td>
                    <button class="btn btn-primary" onclick="AbrirModalOrden(${producto.productoId})">Orden produccion</button>
                </td>
            `

            tbodyProductos.appendChild(tr);
        });


    } catch (error) {
        console.error(error);
    }
}



/* function CargarEditarProductos() 
{
   
    let id = document.getElementById("productoId").value;
    console.log(id)

    if(id == 0)
    {
        CargarProducto();
    } else {
        EditarProducto(id);
    }
} */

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

async function EditarProducto()
{
    document.getElementById("errorEditarDescripcion").innerHTML = "";


    let editarProductoId = document.getElementById("editarProductoId").value;
    let costoProducto = document.getElementById("costoProducto").value;
    let editarDescripcion = document.getElementById("editarDescripcion").value.trim();
    let porcentaje = document.getElementById("porcentaje").value;
    let precioventa = document.getElementById("precioVenta").value.trim();


    let campovacio = true;

    if(!editarDescripcion)
    {
        document.getElementById("errorEditarDescripcion").innerHTML = "Falta la descripcion";
        campovacio = false
    }

    if(campovacio == false)
    {
        return
    }


    const producto = {
        /* ProductoId: editarProductoId, */
        Descripcion: editarDescripcion,
        PorcentajeGanancia: porcentaje,
        PrecioVenta: precioventa,
        
    };

    const result = await Swal.fire({
                   title: `"¿Desea editar el producto?" ${editarProductoId}` ,
                   showCancelButton: true,
                   confirmButtonText: "CREAR",
        });

    if(!result.isConfirmed)
    {
        return;
    }

    try {
        const respuesta = await fetch(`${linkApi}/productos/${editarProductoId}`, {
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
    $("#modalEditarProducto").modal("show");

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

        document.getElementById("editarProductoId").value = producto.productoId;
        document.getElementById("costoProducto").value = producto.costoTotal;
        document.getElementById("editarDescripcion").value = producto.descripcion;
        document.getElementById("porcentaje").value = producto.porcentajeGanancia;
        document.getElementById("precioVenta").value = producto.precioVenta;

        console.log(producto);

    } catch (error) {
        console.log(error);
        Swal.fire("Error", "No se pudo traer el producto", "error");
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

        TraerTablaComposicion(productoId);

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

    const composicionPruducto =  {
        /* ProductoId: productoId, */
        MaterialId: materialId,
        Cantidad: cantidad,
    }

    /* console.log(composicionPruducto) */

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
            body: JSON.stringify(composicionPruducto),

        })

        if(!respuesta.ok)
        {
        const mensaje = await respuesta.text();
            Swal.fire({
            icon: "error",
            title: "Oops...",
            text: mensaje || "Error al cargar el material",
            });
            console.log(mensaje)
        return;
        };

        /* var composicion = await respuesta.json() */

        LimpiarCamposModalComposicion();

        TraerTablaComposicion(productoId);


        
    } catch (error) {
        console.error(error);
    }
}

async function TraerTablaComposicion(productoId)
{

    console.log(productoId)
    try {
        const respuesta = await fetch(`${linkApi}/composicion/${productoId}`, {
            method: "GET",
            headers:{ "Content-Type": "application/json"},
        });

        if(!respuesta.ok)
        {
        const mensaje = await respuesta.text();
            Swal.fire({
            icon: "error",
            title: "Oops...",
            text: mensaje || "Error al traer el listado",
            });
            console.log(mensaje)
        return;
        };

        const listado = await respuesta.json();
        console.log("LISTADO", listado);

        const tituloProducto = document.getElementById("tituloModalComposicion");
        tituloProducto.innerHTML = "";

        tituloProducto.innerHTML =  `Composicion - ${listado.nombreProducto} `      

        const tbodyComposicion = document.getElementById("tbodyComposicion");
        tbodyComposicion.innerHTML = "";

        listado.materiales.forEach(item => {
            const tr = document.createElement("tr");
            tr.innerHTML =  `

                <td>${item.nombreMaterial}</td>
                <td>${item.cantidad}</td>
                <td>${item.precioCostoUnitario}</td>
                <td>${item.subtotal}</td>
                <td>
                    <button class="btn btn-primary" onclick="EliminarMaterial(${item.materialProducto}, ${productoId})">Eliminar</button>   
                </td>

            `

            tbodyComposicion.appendChild(tr);
        });




    } catch (error) {
        console.error(error);
    }
}

async function EliminarMaterial(materialProductoId, productoId) {
    
    
    const result = await Swal.fire({
                   title: `¿Desea eliminar el material ${materialProductoId}?`,
                   showCancelButton: true,
                   confirmButtonText: "ELIMINAR",
        });

    if(!result.isConfirmed)
    {
        return;
    }


    try {
        const respuesta = await fetch(`${linkApi}/composicion/${materialProductoId}`, {
            method: "DELETE",
            headers:{ "Content-Type": "application/json"},
            
        });

        /* console.log(materialProductoId) */

        if(!respuesta.ok)
        {
        const mensaje = await respuesta.text();
            Swal.fire({
            icon: "error",
            title: "Oops...",
            text: mensaje || "No se pudo eliminar el material con id",
            });
            console.log(mensaje)
        return;
        };



        await Swal.fire("!Material eliminado!", "", "success")

        TraerTablaComposicion(productoId);

    } catch (error) {
        
    }

}

async function AbrirModalOrden(productoId)
{
    $("#modalOrdenProduccion").modal("show");

    let ordenProductoId = document.getElementById("ordenProductoId").value = productoId;
    

    console.log(ordenProductoId)
}

async function VerOrden(productoId)
{
    document.getElementById("errorFecha").innerHTML = "";
    document.getElementById("errorCantidadAProducir").innerHTML = "";


    let productoOrdenId = document.getElementById("ordenProductoId").value;
    let fecha = document.getElementById("fechaOrden").value;
    let cantidadProducto = document.getElementById("cantidadProductos").value;

    var campovacio = true;

    if(!fecha)
    {
        document.getElementById("errorFecha").innerHTML = "Debe ingresar una fecha";
        campovacio = false
    }

    if(cantidadProducto < 0 || cantidadProducto == 0)
    {
        document.getElementById("errorCantidadAProducir").innerHTML = "LA cantidad debe ser mayor a cero";
        campovacio = false
    }

    if(campovacio == false)
    {
        return
    }



    let fechaFormateada = new Date (fecha).toLocaleDateString("es-AR");
    
    try {
        const respuesta = await fetch(`${linkApi}/composicion/${productoOrdenId}`, {
        method: "GET",
        headers: { "Content-Type": "application/json"},
    });

    if(!respuesta.ok)
        {
        const mensaje = await respuesta.text();
            Swal.fire({
            icon: "error",
            title: "Oops...",
            text: mensaje || "No se pudo obtener la composicion",
            });
            console.log(mensaje)
        return;
        };
    
    const composicion = await respuesta.json();

    let tituloOrdenDeTrabajo = document.getElementById("materialOrdenTrabajo") ;
    tituloOrdenDeTrabajo.innerHTML = "";

    tituloOrdenDeTrabajo.innerHTML = `${composicion.nombreProducto} -- Cantidad: ${cantidadProducto} -- Fecha: ${fechaFormateada}`;

    const tbodyOrdenTrabajo = document.getElementById("tbodyOrdenTrabajo");
    tbodyOrdenTrabajo.innerHTML = "";
    
    let totalMateriales = 0
    composicion.materiales.forEach(material => { 

        const cantidad = material.cantidad * cantidadProducto;
        const subtotal = material.subtotal * cantidadProducto;

        totalMateriales += subtotal;
        const tr = document.createElement("tr");
        tr.innerHTML = `
                <td>${material.nombreMaterial}</td>
                <td>${cantidad}</td>
                <td>${material.precioCostoUnitario}</td>
                <td>${subtotal}</td>
        `

        tbodyOrdenTrabajo.appendChild(tr)
    });

    const trTotal = document.createElement("tr");

    trTotal.innerHTML = `
    <td colspan="3" class="text-end fw-bold">TOTAL MATERIALES:</td>
    <td class="fw-bold">${totalMateriales.toFixed(2)}</td>
`;

tbodyOrdenTrabajo.appendChild(trTotal);
    console.log(composicion);



    


    } catch (error) {
        console.error(error);
        Swal.fire({
        icon: "error",
        title: "Error de conexión",
        text: "No se pudo conectar con la API",
    });
    }
    
}

async function EliminarProducto(productoId)
{
    const result = await Swal.fire({
                   title: "¿Desea eliminar el producto?",
                   showCancelButton: true,
                   confirmButtonText: "ELIMINAR",
        });

    if(!result.isConfirmed)
    {
        return;
    }

    try {

        let respuesta = await fetch(`${linkApi}/productos/${productoId}`, {
            method: "DELETE",
            headers: {"Content-Type": "application/json",}
        });

    if(!respuesta.ok)
        {
            const mensaje = await respuesta.text(); 
            Swal.fire({
             icon: "error",
             title: "Oops...",
             text: mensaje || "Error al eliminar el producto",
             });
             return;
        };

    TraerProductos ();

        
    } catch (error) {
        
        Swal.fire({
        icon: "error",
        title: "Error de conexión",
        text: "No se pudo eliminar el producto con la API",
    });
    }
}


function LimpiarModal ()
{
    document.getElementById("productoId").value = 0;
    document.getElementById("descripcion").value = "";
    
    
}

function LimpiarCamposModalComposicion()
{
    document.getElementById("selectMaterial").value = "";
    document.getElementById("cantidad").value = 0;
}

function LimpiarCamposModalOrden()
{
    document.getElementById("fechaOrden").value = "";
    document.getElementById("cantidadProductos").value = 0;
}



function LimpiarModalComposicion ()
{
    document.getElementById("productoIdComposicion").value = 0;
    document.getElementById("selectMaterial").value = "";
    document.getElementById("cantidad").value = 0;
}

function LimpiarModalOrden(){
    document.getElementById("fechaOrden").value = "";
    document.getElementById("cantidadProductos").value = 0;
    document.getElementById("tbodyOrdenTrabajo").innerHTML = "";
    document.getElementById("materialOrdenTrabajo").innerHTML = "";

}
//Limpiar modal
document.getElementById("modalProducto").addEventListener("hidden.bs.modal", function () {
    LimpiarModal();
});

//Limpiar modal composicion
document.getElementById("modalComposicion").addEventListener("hidden.bs.modal", function () {
    LimpiarModalComposicion();
});

//Limpiar modal orden
document.getElementById("modalOrdenProduccion").addEventListener("hidden.bs.modal", function () {
    LimpiarModalOrden();
});


//Hacer todos los imput en mayuscula
document.querySelectorAll(".mayuscula").forEach(input => {
    input.addEventListener("input", function () {
        this.value = this.value.toUpperCase();
    });
});

{
    const inputPorcentaje = document.getElementById("porcentaje");
    const inputPrecioVenta = document.getElementById("precioVenta");
    const inputCosto = document.getElementById("costoProducto");

    const aNumero = (txt) => parseFloat(String(txt).replace(",", ".")) || 0;

    inputPorcentaje.addEventListener("input", () => {
        const costo = aNumero(inputCosto.value);
        const pct = aNumero(inputPorcentaje.value);
        inputPrecioVenta.value = (costo * (1 + pct / 100)).toFixed(2);
    });

    inputPrecioVenta.addEventListener("input", () => {
        const costo = aNumero(inputCosto.value);
        const pv = aNumero(inputPrecioVenta.value);
        inputPorcentaje.value = costo > 0
            ? (((pv - costo) / costo) * 100).toFixed(2)
            : 0;
    });
}




/* IMPRIMIR ORDEN DE TRABAJO */

function ImprimirOrden() {

    const titulo = document.getElementById("materialOrdenTrabajo").innerText;
    const tabla = document.querySelector("#tbodyOrdenTrabajo").parentElement.outerHTML;

    const ventana = window.open("", "_blank");

    ventana.document.write(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <title>Orden de Trabajo</title>

            <style>
                body {
                    font-family: Arial, sans-serif;
                    margin: 40px;
                    color: #222;
                }

                .encabezado {
                    display: flex;
                    justify-content: space-between;
                    border-bottom: 2px solid #222;
                    padding-bottom: 15px;
                }

                .empresa h2 {
                    margin: 0;
                }

                .orden {
                    text-align: right;
                }

                .titulo {
                    text-align: center;
                    margin: 30px 0;
                }

                .datos {
                    margin-bottom: 25px;
                    line-height: 1.8;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 15px;
                }

                th, td {
                    border: 1px solid #999;
                    padding: 10px;
                }

                th {
                    background-color: #eee;
                }

                tbody tr:last-child {
                    font-weight: bold;
                    background-color: #eee;
                }

                .observaciones {
                    margin-top: 40px;
                }

                .firmas {
                    display: flex;
                    justify-content: space-around;
                    margin-top: 90px;
                    text-align: center;
                }

                .firma {
                    width: 220px;
                    border-top: 1px solid #222;
                    padding-top: 10px;
                }

                @media print {
                    body {
                        margin: 20mm;
                    }

                    * {
                        print-color-adjust: exact;
                        -webkit-print-color-adjust: exact;
                    }
                }
            </style>
        </head>

        <body>

            <div class="encabezado">

                <div class="empresa">
                    <h2>MI EMPRESA</h2>
                    <p>Orden de producción</p>
                </div>

                <div class="orden">
                    <h2>ORDEN DE TRABAJO</h2>
                    <p>Fecha de emisión: ${new Date().toLocaleDateString("es-AR")}</p>
                </div>

            </div>

            <div class="titulo">
                <h2>Detalle de fabricación</h2>
            </div>

            <div class="datos">
                <strong>Producto y planificación:</strong>
                <p>${titulo}</p>
            </div>

            <h3>Materiales necesarios</h3>

            ${tabla}

            <div class="observaciones">
                <h3>Observaciones:</h3>
                <br><br>
                ______________________________________________
            </div>

            <div class="firmas">

                <div class="firma">
                    Responsable de producción
                </div>

                <div class="firma">
                    Autorización
                </div>

            </div>

        </body>
        </html>
    `);

    ventana.document.close();

    ventana.onload = function() {
        ventana.print();
    };
}





/*  */

TraerProductos ()