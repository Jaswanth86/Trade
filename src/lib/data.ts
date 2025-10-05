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

let dataStore: { [key: string]: ChartData[] } = {};

const initializeDataForToken = (tokenAddress: string) => {
    let data: ChartData[] = [];
    const now = new Date();
    for (let i = 29; i >= 0; i--) {
        const { price, rsi } = generateRandomData(data.length > 0 ? data[data.length - 1] : undefined);
        const date = new Date(now.getTime() - i * 2000);
        data.push({
            date: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            price: price,
            rsi: rsi,
        });
    }
    dataStore[tokenAddress] = data;
}

TOKENS.forEach(token => {
    initializeDataForToken(token.address);
});

export const getUpdatedData = (tokenAddress: string): ChartData[] => {
    if (!dataStore[tokenAddress]) {
        initializeDataForToken(tokenAddress);
    }
    
    let currentData = dataStore[tokenAddress];
    
    const lastDataPoint = currentData[currentData.length - 1];
    const { price, rsi } = generateRandomData(lastDataPoint);
    const newDataPoint = {
        date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        price,
        rsi,
    };
    
    const newData = [...currentData, newDataPoint];
    dataStore[tokenAddress] = newData.slice(newData.length > 30 ? 1 : 0);

    return dataStore[tokenAddress];
}
