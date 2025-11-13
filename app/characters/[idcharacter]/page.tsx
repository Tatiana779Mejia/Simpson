interface ParamsName {
    params: Promise<{
        characters: Float32List;
    }>;
}
 
 
 
export default async function BlogName ( {params}: ParamsName ) {
 
const { characters } = await params;
 
    return(
        <div className="w-full h-screen flex justify-center items-center">
        <h1> This is the { characters}'s blog </h1>
        </div>
    )
 
}