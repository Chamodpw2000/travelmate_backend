import { AccommodationModel } from "../models/Accommodation.js";
import { DestinationModel } from "../models/Destination.js";
import { GuideModel } from "../models/Guide.js";
import { RestaurantModel } from "../models/Restaurant.js";
import axios from "axios";
import { TransportationServiceModel } from "../models/Transportation.js";
export async function chat(req, res) {
    try {
        console.log("Chat request received:", req.body);
        const { message } = req.body;
        const { context } = req.body;

        let contextData = {};

        switch (context) {
            case "Guides":
                contextData = await GuideModel.find({});
                break;
            case "Destinations":
                contextData = await DestinationModel.find({});
                break;
            case "Restaurants":
                contextData = await RestaurantModel.find({});
                break;
            case "Accommodations":
                contextData = await AccommodationModel.find({});
                break;
            case "Transportation":
                contextData = await TransportationServiceModel.find({});
       
                break;
            default:
                break;
        }

        let reply;
        console.log("Context Data:", JSON.stringify(contextData));
        
        if (context !== "") {
            // Call query-context endpoint for specific context
            const response = await axios.post('https://travelmate-ai-chatbot-fastapi.onrender.com/query-context', {
                question: message,
                context: context,
                contextData: contextData,
                thread_id: "1"  // Different users = different conversations
            });
            reply = response.data;
        } else {
            // Call chat endpoint for "All" context
            const response = await axios.post('https://travelmate-ai-chatbot-fastapi.onrender.com/chat', {
                question: message,
                thread_id: "1"  // Different users = different conversations
            });
            reply = response.data;
        }

        console.log(reply);

        res.status(200).json({
            reply: reply.response,
            context: context || {},
            success: reply.status,
            data: contextData
        });

    } catch (error) {
        console.error("Error in chat controller:", error);
        
        // Handle 422 validation errors from FastAPI
        if (error.response && error.response.status === 422) {
            console.error("Validation error details:", JSON.stringify(error.response.data, null, 2));
            return res.status(422).json({ 
                error: "Invalid request format",
                details: error.response.data.detail || error.response.data,
                message: "The AI service rejected the request format. Check server logs for details."
            });
        }
        
        // Provide more specific error messages
        if (error.code === 'ECONNRESET' || error.code === 'ECONNREFUSED') {
            return res.status(503).json({ 
                error: "AI service is unavailable",
                details: "Cannot connect to the AI service."
            });
        }
        
        if (error.code === 'ETIMEDOUT') {
            return res.status(504).json({ 
                error: "Request timeout",
                details: "The AI service took too long to respond."
            });
        }
        
        res.status(500).json({ 
            error: "Internal server error",
            message: error.message 
        });
    }
}