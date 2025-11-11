export const endPoints={
    auth : {
           sign_in:`/auth/login`,
           sign_Up:`/auth/register`,
          profile_details:`/user/signup`,
          otp:`/auth/verify-otp`
    }
}
export const  points=[
    endPoints.auth.sign_in,
    endPoints.auth.sign_Up,
    endPoints.auth.profile_details,
    endPoints.auth.otp
]
