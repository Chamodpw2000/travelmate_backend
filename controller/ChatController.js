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
            case "Hotels":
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
            const response = await axios.post('http://localhost:5000/query-context', {
                question: message,
                context: context,
                contextData: contextData,
                thread_id: "1"  // Different users = different conversations
            });
            reply = response.data;
        } else {
            // Call chat endpoint for "All" context
            const response = await axios.post('http://localhost:5000/chat', {
                message: message,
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
        res.status(500).json({ error: "Internal server error" });
    }
}