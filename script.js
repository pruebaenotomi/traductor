
const diccionario = {
    
    "xotho": "cero",
    "n'a": "Uno",
    "Yojo": "Dos",
    "hñu": "Tres",
    "g'o": "cuatro",
    "kuta": "cinco",
    "rajto": "seis",
    "yojto": "siete",
    "Hñäjto": "ocho",
    "gujto": "nueve",
    "r'eta": "diez",
    "r'eta mä n'a":"once",
    "r'eta mä yojo": "doce",
     "r'eta mä hñu":"trece",
    "r'eta mä g´o":"catorce",
    "r'eta mä kuta":"quince",
    "r'eta mä rajto":"dieciseis",
    "tashi ku": "haba blanca",
    "tsotiku": "haba mordida",
    "barbacoa ga dejti": "barbacoa de borrego",
    "mu ga jonjoli": "calabaza con ajonjoli",
    "caldo ga oni": "caldo de pollo",
    "caldo ga ndeni": "caldode res",
    "hi": "chile",
    "shata": "nopal",
    "ntoti charale": "papa con charal",
    "moy": "pescado",
    "tsi": "pulque",
    "mortaza": "quelite de mortaza",
    "naboshi": "quelite de nabo",
    "guinkani": "quelite de cenizo",
    "shidafa": "quelite de trebol",
    "më": "tortilla",
    "nkashti":"amarillo",
    "nkangi":"azul",
    "ntashi":"blanco",
    "cafe":"cafe",
    "gris":"gris",
    "kkupoi":"morado",
    "boti":"negro",
    "naranja":"naranja",
    "nkangi":"verderde",
    "ntheni":"rojo",
    "rosa":"rosa",
    "hañu": "hola",
    "xá nixi": "buenas noches",
    "xá méi": "bienvenido",
    "raxá": "buenos dias",
    "de r´axa": "buenas tardes",
    "xá nixi": "buenas noches",
    "¿hanza t´uki?": "¿cómo estás",
    "¿hanza t´ui?": "¿cómo te va?",
    "¿hanza nja t´ui?": "¿cómo va todo",
    "¡xá hño gá n´u´i!": "¡encantado de conocerte!",
    "¡xá hño gá r´a´i ntsu´tsi!": "encantado de saludarte",
    "¡xá hño gá n´u´i": "¡encantado de verte!",
    "¿te jabu?": "¿qué hay?",
    " ¡xá hño!": "¡mucho gusto!",
    "te thogi": "¿que pasa?",
    "¿hanza t´u?": "¿qué tal",
    "uene": "bebe",
    "tatho": "tio",
    "metho": "tia",
    "miki": "concuño de hombre a hombre",
    "koo": "suegra",
    "meko": "cuñada de hombre a mujer",
    "beditsi": "sobrino",
    "njuu/kjue": "hermana",
    "idä": "hermano de mujer a hombre",
    "kjuadä": "hermano de hombre a hombre",
    "nxöo": "nieta",
    "ku": "hermano",
    "njue/nkjue": "de hermana a hermana",
    "minjo": "concuña",
    "me´ko": "cuñada de hombre a mujer",
    "nkju": "de hermano a herma", 
    "thaskua":"puerco",
    "Dähni":"gallo",
    "ndä":"vaca",
    "ndämfri":"toro",
    "t'ani":"gallina",
    "dëni":"borregp",
    "zana":"cascabel",
    "mixi":"ardilla",
    "xuni":"conejo",
    "tsumi":"huron",
    "xä'ti":"lagartija",
    "mixi maxei":"cocomixtle",
    "yo":"perro",
    "buro":"burro",
    "fani":"caballo",
    "ximo":"raton",
    "mishi":"gato",
    "hña": "lengua",
    "na": "ojo",
    "na": "cabeza",
    "da": "ojo",
    "ne": "boca",
    "jane": "lengua",
    "gu": "oreja",
    "sta": "cabello",
    "hmi": "cara",
    "yuga": "cuello",
    "xinxi": "hombro",
    "maye": "brazo",
    "ye": "mano",
    "tsi": "diente",
    "tiña": "pecho",
    "ndate": "corazon",
    "xutha": "espalda",
    "mui": "estomago",
    "xinthe": "pierna",
    "ñahmu": "rodilla",
    "ua": "pie",
    "ximoshasha": "uña",
    "hats'i":"buenos dias",
    "ki dee":"buenas tardes",
    "haxjä":"buenas noches",
    "jar mäte":"por favor",
    "jamädi":"gracias",
    "hinter m'e a":"de nada",
    "nzeki":"permiso",
    "di tsa'ne'":"lo siento",
    "¿honja gi'bui?":"¿como estas?",
    "di'bui xi hño":"estoy bien",
    "di dathi":"estoy mal",
    "txubu hää¨njabu":"mas o menos",
    "punigi":"disculpe",
    "kor seki":"con permiso",
    "xkar nthewi":"hasta luego",
    "jar xudi":"hasta mañana",

};

// TRADUCIR
function traducir() {
    let texto = document.getElementById("entrada").value.toLowerCase().trim();
    let direccion = document.getElementById("direccion").value;
    let resultado = "";

    if (direccion === "otomi-es") {
        resultado = diccionario[texto] || "No encontrado";
    } else {
        let invertido = Object.fromEntries(
            Object.entries(diccionario).map(([k, v]) => [v, k])
        );
        resultado = invertido[texto] || "No encontrado";
    }

    document.getElementById("resultado").innerText = resultado;
}

// AGREGAR PALABRAS
function agregarPalabra() {
    let otomi = document.getElementById("nuevaOtomi").value.toLowerCase().trim();
    let espanol = document.getElementById("nuevoEspanol").value.toLowerCase().trim();

    if (!otomi || !espanol) {
        alert("Completa ambos campos");
        return;
    }

    diccionario[otomi] = espanol;

    // Guardar en "base de datos"
    localStorage.setItem("diccionario", JSON.stringify(diccionario));

    alert("Palabra guardada");

    document.getElementById("nuevaOtomi").value = "";
    document.getElementById("nuevoEspanol").value = "";
}

// AUDIO
function hablar() {
    let texto = document.getElementById("entrada").value;
    if (!texto) return;

    let voz = new SpeechSynthesisUtterance(texto);
    voz.lang = "es-ES";
    speechSynthesis.speak(voz);
}
// Cargar JSON automáticamente
fetch("diccionario.json")
    .then(res => res.json())
    .then(data => {
        diccionario = { ...diccionario, ...data };
        localStorage.setItem("diccionario", JSON.stringify(diccionario));
    });