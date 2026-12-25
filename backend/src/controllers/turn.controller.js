//METERED_APP_DOMAIN TURN server Config
export const getTurnCredentials = async (req, res) => {
    try {
        const url = `https://${process.env.METERED_APP_DOMAIN}/api/v1/turn/credentials?apiKey=${process.env.METERED_CREDENTIAL_API_KEY}`;

        const response = await fetch(url);

        const data = await response.json();

        if (!response.ok) {
            console.error("Metered API response:", data);

            return res.status(response.status).json({
                error: "Metered API request failed",
                details: data
            });
        }

        return res.status(200).json({
            iceServers: data
        });

    } catch (error) {
        console.error("TURN error:", error.message);

        return res.status(500).json({
            error: "Unable to retrieve TURN credentials"
        });
    }
};