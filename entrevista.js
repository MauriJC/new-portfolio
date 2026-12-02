const { a } = require("framer-motion/client");

interface PersonaInterface {
    hablar()
} 


abstract class Persona implements PersonaInterface  {
  nombre;
  apellido;
  edad;

  constructor(nombre, apellido, edad) {
    this.nombre = nombre;
    this.apellido = apellido;
    this.edad = edad;
  }

  hablar(){
    return "Estoy hablando";
  }
}

class Vendedor extends Persona {
  sueldo;

  constructor(nombre,apellido,edad,sueldo){
    super(nombre,apellido,edad);
    this.sueldo = sueldo;
  };
}

function esPalindromo (palabra){
    let palabraInvertida = palabra.reverse();

    if(palabra == palabraInvertida){
        return "Es palindromo"
    }

    return "No es palindromo"

}



AGENDA => CONTACTOS, APELLIDO, NOMBRE, TELEFONO Y <PROVINCIA>
</PROVINCIA>



CREATE TABLE USUARIO{
    ID,
    NOMBREDEUSUARIO,
    CONTRASENA,
}
1
a
N
CONTACTO {
    ID,
    NOMBRE, 
    APELLIDO,
    TELEFONO,
    idProvincia FK()
    idUsuario FK()
}

N
a
1

PROVINCIA{
    ID,
    NOMBRE,
}


SELECT * FROM USUARIO u JOIN CONTACTO c 
ON u.id = c.id 
WHERE c.nombre = "Lucas" AND U.ID = 10;



SELECT * FROM PROVINCIA p JOIN CONTACTO c 
ON p.id = c.idProvincia 
WHERE p.nombre = "Tucuman"; 






