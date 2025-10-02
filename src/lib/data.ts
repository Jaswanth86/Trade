import { type ChartData } from '@/components/dashboard/price-chart';

export type Token = {
  name: string;
  address: string;
  shortAddress: string;
};

export const TOKENS: Token[] = [
  {
    name: 'Quantum Leap',
    address: 'FCuk4XWLR6fAJFTcQoMrm3KeywSt2X6wK4Ufh4Xjpump',
    shortAddress: 'FCuk4X...pumo',
  },
  {
    name: 'Stellar Forge',
    address: 'HkutG4exp1CxzGaDggWwMgPtQ2hXP2Sesde7WGVcpump',
    shortAddress: 'HkutG4...pump',
  },
  {
    name: 'Nebula Nomad',
    address: '8gQkv453h8zzwBNDvJdtVo74DYX5kqAAog1tdHNypump',
    shortAddress: '8gQkv4...pump',
  },
  {
    name: 'Celestial Rift',
    address: '9jobFsdS15aSwdD3HnfbCpDhmUx5hABkf7qN58LXpump',
    shortAddress: '9jobFs...pump',
  },
  {
    name: 'Cosmic Pulse',
    address: '6yHorJkrtdKT1u2mwAFoLP9E3xoCUp2s5kqmgMSupump',
    shortAddress: '6yHorJ...pump',
  },
];

const generateRandomData = (lastData?: ChartData) => {
  let newPrice: number;
  let newRSI: number;

  if (lastData) {
    const priceChange = (Math.random() - 0.5) * 0.1 * lastData.price;
    newPrice = Math.max(0.00000001, lastData.price + priceChange);

    const rsiChange = (Math.random() - 0.5) * 5;
    newRSI = Math.max(0, Math.min(100, lastData.rsi + rsiChange));
  } else {
    newPrice = Math.random() * 0.00001 + 0.00000002;
    newRSI = 30 + Math.random() * 40;
  }

  return {
    price: newPrice,
    rsi: newRSI,
  };
};


export const generateInitialData = (tokenAddress: string, points = 30): ChartData[] => {
  let data: ChartData[] = [];
  const now = new Date();
  
  for (let i = points - 1; i >= 0; i--) {
    const { price, rsi } = generateRandomData(data.length > 0 ? data[data.length - 1] : undefined);
    const date = new Date(now.getTime() - i * 2000); // 2 seconds apart
    data.push({
      date: date.toLocaleTimeString(),
      price: price,
      rsi: rsi,
    });
  }
  return data;
};

export const addDataPoint = (currentData: ChartData[]): ChartData[] => {
    const lastDataPoint = currentData[currentData.length - 1];
    const { price, rsi } = generateRandomData(lastDataPoint);
    const newDataPoint = {
        date: new Date().toLocaleTimeString(),
        price,
        rsi,
    };
    
    const newData = [...currentData, newDataPoint];
    return newData.slice(newData.length > 30 ? 1 : 0);
};