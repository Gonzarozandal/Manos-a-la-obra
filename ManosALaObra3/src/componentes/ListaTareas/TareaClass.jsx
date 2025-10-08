class TareaClass {
  constructor(titulo) {
    this.id = Date.now();
    this.titulo = titulo;
    this.completada = false;
  }
}

export default TareaClass;
