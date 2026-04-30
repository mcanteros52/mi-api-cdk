exports.handler = async (event) => {

    const body = JSON.parse(event.body)
    const nombre = body.nombre

    return {
        statusCode: 200,
        body: "Hola " + nombre + ", bienvenido a mi primera API DESA!"
    }
}