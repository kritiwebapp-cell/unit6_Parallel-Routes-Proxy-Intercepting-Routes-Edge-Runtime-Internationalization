//select edge run time
export const runtime = "edge";

export async function GET() {

    return Response.json({
        id: 1,
        destination: "Manali",
        country: "India",
        famousFor: "Snow Mountains",
        bestTime: "December to February"
    });

}
//When a user sends a request to the API, 
// the code can execute at an Edge Server located closer to the user.