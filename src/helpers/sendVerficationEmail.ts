import { resend } from "../library/Resend";
import VerificationEmail from "@/Email/VerificationEmail"; 
import { ApiResponse } from "../types/apiResponse"; 





export async function SendVerificationEmail(
    username: string ,
    email: string ,
    VerifyCode: string
): Promise<ApiResponse>{
  try {
    await resend.emails.send({
       from: 'Acme <onboarding@resend.dev>' ,
        to: email ,
        subject: 'Multi-Tenant SAAS Platform | verification Code' ,
        react: VerificationEmail({username , otp:VerifyCode})
    });
    return { success: true , message: 'verificastion email send successfully'}
  } catch (emailerror) {
    console.log('email sending errors' , emailerror);
    
    return { success: false , message: 'verification email sending error '}
  }
}