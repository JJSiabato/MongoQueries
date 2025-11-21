/* CRUD */

// Insertar un nuevo registro
db["RNTCasanare"].insertMany([
    {
       "codigo_rnt": 5214,
       "estado_rnt": "ACTIVO",
       "razon_social": "HOTEL FLORIDAZUL",
       "departamento": "CASANARE",
       "codigo_departamento": 85,
       "municipio": "AGUAZUL",
       "codigo_municipio": 85010,
       "nit": 4109499,
       "categoria": "ESTABLECIMIENTOS DE ALOJAMIENTO TURÍSTICO",
       "subcategoria": "HOTEL",
       "habitaciones": 30,
       "camas": 45,
       "empleados": 2,
       "anio": 2018
    }
 ]);

 // Listar todos los hoteles en Yopal
 db["RNTCasanare"].find({ MUNICIPIO: "YOPAL" })

 // Actualizar el registro con razon social HOTEL ARISTI
 db["RNTCasanare"].updateOne(
    { razon_social: "HOTEL ARISTI" },
    { $set: { empleados: 5 } }
 );

// Eliminar el registro con código 9999
db["RNTCasanare"].deleteOne({ codigo_rnt: 9999 });


/* FILTROS */
// Cuántos hoteles hay con más de 20 habitaciones?
db["RNTCasanare"].find({ habitaciones: { $gt: 20 } });

// Cuántos hoteles hay en Yopal?
db["RNTCasanare"].find({   
    MUNICIPIO: "YOPAL",
  ESTADO_RNT: "ACTIVO"
});

// Cuántos agencias de viajes hay en cada municipio?
db["RNTCasanare"].find({
    CATEGORIA: "AGENCIA DE VIAJES",
    AÑO: { $gte: 2018, $lte: 2020 }
 });


 /* AGREGACIONES */
// Cuántos hoteles hay en cada municipio?
db["RNTCasanare"].aggregate([
    { $group: { _id: "$MUNICIPIO", total: { $sum: 1 } } },
    { $sort: { total: -1 } }
 ]);

// Cuál es el promedio de habitaciones por subcategoría?
db["RNTCasanare"].aggregate([
    {
       $group: {
          _id: "$SUB_CATEGORIA",
          promedio_habitaciones: { $avg: "$NUMERO_DE_HABITACIONES" }
       }
    }
 ]);

// Cuántas camas hay en cada municipio?
db["RNTCasanare"].aggregate([
    {
       $group: {
          _id: "$MUNICIPIO",
          camas_totales: { $sum: "$NUMERO_DE_CAMAS" }
       }
    },
    { $sort: { camas_totales: -1 } }
 ]);

// Cuántos empleados hay en cada categoría?
db["RNTCasanare"].aggregate([
    {
       $group: {
          _id: "$CATEGORIA",
          total_empleados: { $sum: "$NUMERO_DE_EMPLEADOS" }
       }
    }
 ]);

