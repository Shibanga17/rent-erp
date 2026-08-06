const API_URL = process.env.NEXT_PUBLIC_API_URL!;

export async function api<T>(
    endpoint: string,
    options: RequestInit = {},
): Promise<T> {

    const token =
        typeof window !== "undefined"
            ? localStorage.getItem("access_token")
            : null;

    const isFormData =
        options.body instanceof FormData;

    const response = await fetch(

        `${API_URL}${endpoint}`,

        {

            ...options,

            headers: {

                ...(isFormData
                    ? {}
                    : {
                        "Content-Type":
                            "application/json",
                    }),

                ...(token && {
                    Authorization:
                        `Bearer ${token}`,
                }),

                ...(options.headers || {}),

            },

        },

    );

    if (!response.ok) {

        let error: any;

        try {

            error = await response.json();

        } catch {

            throw new Error(
                "Something went wrong.",
            );

        }

        throw error;

    }

    return response.json();

}