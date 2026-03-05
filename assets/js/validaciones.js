$("#form_categorias").submit(function(){
    var nombre = $("#categorias").val();
    if($.trim(nombre) ===''){
        alert("Debe completar el nombre de la categoria \nLucas Hernández ");
        return false;
    }
    return true;
})

$("#form_productos").submit(function(){
    var producto = $("#nombre").val();
    var description = $("#description").val();
    var imagen = $("#imagen").val();
    var categoria = $("#categoria").val(); 
    
    var errores = []; // se almacenaran los errores
    
    if($.trim(producto)===''){
        errores.push("Debe ingresar el nombre del producto.");
    }
     if($.trim(description)===''){
        errores.push("Debe ingresar una descripción del producto.");
    }
     if($.trim(imagen)===''){
        errores.push("Debe ingresar una imagen.");
    }
     if($.trim(categoria)===''){
        errores.push("Debe ingresar la categoria del producto.");
    }
    if (errores.length > 0) {
        errores.push("Lucas Hernández");
        alert (errores.join("\n")); 
        return false;
    }
    return true;
    
})
