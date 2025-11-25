


export const getMethod = async (url: string) => {
    let apiUrl = `https://mixo-fe-backend-task.vercel.app${url}`;
    console.log(apiUrl, "apiUrl------------");
    try {
        const response = await fetch(apiUrl, {
            method: 'GET',
            headers: {
                "Content-Type": "application/json",
            },

        });
        // console.log();
        const json: any = await response?.json();
        return json;
    } catch (error) {
        console.error('Error in postMethod:', error);
        throw error; // Re-throw the error to be handled by the caller
    }
}