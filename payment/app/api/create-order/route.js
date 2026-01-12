
import { NextResponse } from "next/server"
import Razorpay from 'razorpay'


export async function POST(req) {
    try {
       const {amount}=await req.json()

//validation

if(!amount || amount<=0){
return NextResponse.json(
    {error:"Invalid Amount"},
    {status:400}
)
}
        const razorpay=new Razorpay({
            key_id:process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
            key_secret:process.env.RAZORPAY_KEY_SECRET
        })

    const order=await razorpay.orders.create({
        amount:amount*100,
         currency: "INR",
      receipt: `receipt_${Date.now()}`,
    })

  return NextResponse.json(order);
    } catch (error) {
        return NextResponse.json(
            { error:"Order Creation Failed"},
            {status:500}
    
    )
    }
}