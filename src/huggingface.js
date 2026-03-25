// Is function ko ab kisi context se direct lena dena nahi hai.

export async function query(prompt) {
    try {
        const response = await fetch(
            "https://router.huggingface.co/fal-ai/fal-ai/fast-sdxl",
            {
                headers: {
                    // Token ko environment variable se le rahe hain
                    Authorization: `Bearer ${import.meta.env.VITE_HUGGINGFACE_TOKEN}`,
                    "Content-Type": "application/json",
                },
                method: "POST",
                // prompt ko as a parameter le rahe hain
                body: JSON.stringify({ inputs: prompt }),
            }
        );

        if (!response.ok) {
            const errorText = await response.text();
            // Server se aaye error message ke saath ek naya Error throw karein
            throw new Error(`Server error: ${response.status} - ${errorText}`);
        }

        const result = await response.blob();
        return result;

    } catch (error) {
        // Kisi bhi tarah ke error (network, server, etc.) ko aage bhej dein
        console.error("Image generation failed:", error.message);
        throw error;
    }
}