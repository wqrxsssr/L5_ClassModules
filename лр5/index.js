import MineralWater from './MineralWater.js';

const order1 = new MineralWater(0.5, 'дарида', false, true);
const order2 = new MineralWater(1.0, 'боржоми', false, false);

const orders = [order1, order2];

orders.forEach(order => order.show());
