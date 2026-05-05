const { createApp } = Vue;

createApp({
  data() {
    return {
      peso: 0,
      altura: 0
    };
  },
  computed: {
    imc() {
      const p = parseFloat(this.peso);
      const a = parseFloat(this.altura);
      if (!p || !a) return 0;
      return (p / (a * a)).toFixed(2);
    }
  }
}).mount('#app');
