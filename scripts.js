var products = [
        {
        "photo": "img/arepa.png",
        "name": "Arepa",
        "price": 6.00,
        "active": false,
        "quantity": 1
        },
        {
        "photo": "img/assado.png",
        "name": "Asado Negro",
        "price": 24.00,
        "active": false,
        "quantity": 1
        },
        {
        "photo": "img/cachapa.png",
        "name": "Cachapa",
        "price": 5.00,
        "active": false,
        "quantity": 1
        },
                {
        "photo": "img/pepito.png",
        "name": "Pepito",
        "price": 35.00,
        "active": false,
        "quantity": 1
        },
              {
        "photo": "img/gasacaca.png",
        "name": "Gasacaca",
        "price": 6.00,
        "active": false,
        "quantity": 1
        },
        {
        "photo": "img/pabellon.png",
        "name": "Pabellón Criollo",
        "price": 30.0,
        "active": false,
        "quantity": 1
        },
        {
        "photo": "img/hallaca.png",
        "name": "Hallaca",
        "price": 26.0,
        "active": false,
        "quantity": 1
        },
                {
        "photo": "img/parrillada.png",
        "name": "Parrillada",
        "price": 45.00,
        "active": false,
        "quantity": 1
        },
              {
        "photo": "img/patacon.png",
        "name": "Patacón",
        "price": 38.00,
        "active": false,
        "quantity": 1
        },
        {
        "photo": "img/tostones.png",
        "name": "Tostones",
        "price": 3.00,
        "active": false,
        "quantity": 1
        },
       {
        "photo": "img/chicha.png",
        "name": "Chicha",
        "price": 8.00,
        "active": false,
        "quantity": 1
        },
        {
        "photo": "img/cola.png",
        "name": "Coca Cola",
        "price": 5.00,
        "active": false,
        "quantity": 1
        },
        {
        "photo": "img/water.png",
        "name": "Água Mineral",
        "price": 4.00,
        "active": false,
        "quantity": 1
        },
        {
        "photo": "img/papelon.png",
        "name": "Papelón con limón",
        "price": 6.00,
        "active": false,
        "quantity": 1
        },
];

const SelfServiceMachine = {
    data() {
        return {
            products: window.products,
            orderTotal: 0
        }
    },
    methods: {
        toggleActive: function(item){
            item.active = !item.active;
        },
        total: function(){
            var total = 0;
            this.products.forEach(function(item){
                if (item.active){
                    total+= item.price * item.quantity;
                }
            });
           return total.toFixed(2);
        }
    }
};

Vue.createApp(SelfServiceMachine).mount('#app');
