import { Trash } from "lucide-react"


const CartItem = () => {
  return (
   <main className="flex flex-col justify-center gap-3">
     <div className="flex gap-3 px-3 justify-center border-gray-400">

       
        <img className="w-1/3 rounded-2xl" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ52sF2gN5eQUkOkdzXns2-gawWSI-NRQF1izFrHkXJXg&s=10" alt="" />

        <div className="flex flex-col">
            <p>price </p>

        <p> titetl</p>

        <span>
            <button>-</button>
            <span>2</span>
            <button>+</button>
        </span>
             <Trash /> 
        </div>
       
    </div>
<button className="bg-green-400 rounded-2xl py-4 px-10 text-white">
     ثبت سفارش نهایی 
</button>
   </main>

  )
}

export default CartItem