
export interface FoodItem{
    id: string,
name: string,
price: number,
image: string,
category: string,

}
export const foods:FoodItem[] = [
{
id: "1",
name: 'پیتزا مخصوص',
price: 320000,
image: '🍕',
category: 'اصلی',
},
{
id: "2",
name: 'برگر کلاسیک',
price: 280000,
image: '🍔',
category: 'اصلی',
},
{
id: '3',
name: 'هات داگ',
price: 185000,
image: '🌭',
category: 'اصلی',
},
{
id: '4',
name: 'مرغ سوخاری',
price: 260000,
image: '🍗',
category: 'اصلی',
},
{
id: '5',
name: 'سالاد فصل',
price: 140000,
image: '🥗',
category: 'پیش‌غذا',
},
{
id: '6',
name: 'نوشابه',
price: 40000,
image: '🥤',
category: 'نوشیدنی',
},
];