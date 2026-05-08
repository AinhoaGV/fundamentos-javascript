//console.log(JSON.parse("Hola mundo")); // Da error o undefined
console.log(JSON.parse('{"message" : "Hola mundo"}')); // Un string a un objeto
console.log(JSON.stringify({message : "Hola mundo"})); // Un objeto a un string