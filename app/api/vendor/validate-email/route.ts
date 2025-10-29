
type body = {
    data: {
        email: string,
        token: string,
    }
}

const BASE_URL = process.env.SPRING_BOOT_GATEWAY_SERVICE_BASE_URL || "http://localhost:8082";


export async function POST  (req: Request) {

   try {
       const body : body = await req.json()

       const JWT_TOKEN_FOR_VENDOR_SERVICE = process.env.JWT_SECRET_KEY || '';


       const response = await fetch(`${BASE_URL}/api/v0/vendors/validate-email`, {
           method: "POST",
           headers: {
               "Content-Type": "application/json",
               "Authorization": `Bearer ${JWT_TOKEN_FOR_VENDOR_SERVICE}`
           },
           body: JSON.stringify({
               email:body.data.email,
               otp: body.data.token,
           })
       })

       const  data = await response.json().catch(() => null);

       return new  Response(JSON.stringify(data ?? {message: "No Content Returned from Service"}), {
           status: response.status,
           headers: {
               "Content-Type": "application/json"
           }
       })
   } catch (error) {

       console.log("BACKEND FOR FRONTEND ERROR:", error);

       return new Response(JSON.stringify({message: "Internal Server Error"}), {
           status: 500,
           headers: {
               "Content-Type": "application/json"
           }
       })

   }
}