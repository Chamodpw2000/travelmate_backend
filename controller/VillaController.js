import dotenv from "dotenv";
import { VillaModel } from "../models/Villa.js";
dotenv.config({ path: "../.env" });

const AddVilla = async (req, res) => {
    try {
        // Fetch existing villas to calculate the new ID
        const villas = await VillaModel.find({}).sort({ id: 1 }); // Sort by ID in ascending order
        const newId = villas.length > 0 ? villas[villas.length - 1].id + 1 : 1;

        // Create a new villa document
        const villa = new VillaModel({
            id: newId,
            name: req.body.name,
            area: req.body.area,
            address: req.body.address,
            amenities: req.body.amenities,
            description: req.body.description,
            propertyType: req.body.propertyType,
            contactNumber: req.body.contactNumber,
            email: req.body.email,
            website: req.body.website,
            checkInOut: req.body.checkInOut,
            priceRange: req.body.priceRange,
            bedrooms: req.body.bedrooms,
            bathrooms: req.body.bathrooms,
            maxGuests: req.body.maxGuests,
            rating: req.body.rating || 0, // Default rating to 0 if not provided
            isApprovedByAdmin: false, // Default to false, admin needs to approve
            cardImages: req.body.cardImages || [], // Default to empty array if not provided
            caroImages: req.body.caroImages || [], // Default to empty array if not provided
            mainImages: req.body.mainImages || [], // Default to empty array if not provided
        });

        // Save the villa to the database
        await villa.save();
        return res.json({
            success: true,
            message: 'Villa added successfully. Pending admin approval.',
            data: villa,
        });
    } catch (error) {
        console.error('Error adding villa:', error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

const UpdateVilla = async (req, res) => {
    try {
        const { id } = req.params;

        // Update the existing Villa with new data
        const updatedVilla = await VillaModel.findOneAndUpdate(
            { id: id },
            {
                name: req.body.name,
                address: req.body.address,
                amenities: req.body.amenities,
                description: req.body.description,
                propertyType: req.body.propertyType,
                contactNumber: req.body.contactNumber,
                email: req.body.email,
                website: req.body.website,
                checkInOut: req.body.checkInOut,
                priceRange: req.body.priceRange,
                bedrooms: req.body.bedrooms,
                bathrooms: req.body.bathrooms,
                maxGuests: req.body.maxGuests,
                area: req.body.area,
                rating: req.body.rating,
                miniDescription: req.body.miniDescription,
                images: req.body.images,
                isApprovedByAdmin: req.body.isApprovedByAdmin, // Admin can update approval status
            },
            { new: true } // Return the updated document
        );

        if (updatedVilla) {
            return res.json({
                success: true,
                message: 'Villa updated successfully',
                data: updatedVilla,
            });
        } else {
            return res.status(404).json({ success: false, message: 'Villa not found' });
        }
    } catch (error) {
        console.error('Error updating Villa:', error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

const getAllVillas = async (req, res) => {
    try {
        let villas = await VillaModel.find({});
        console.log("All Villas Fetched");
        res.send(villas);
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

const getApprovedVillas = async (req, res) => {
    try {
        // Only fetch villas that are approved by admin
        let approvedVillas = await VillaModel.find({ isApprovedByAdmin: true });
        console.log("Approved Villas Fetched");
        res.send(approvedVillas);
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

const getPendingVillas = async (req, res) => {
    try {
        // Only fetch villas that are pending approval
        let pendingVillas = await VillaModel.find({ isApprovedByAdmin: false });
        console.log("Pending Villas Fetched");
        res.send(pendingVillas);
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

const approveVilla = async (req, res) => {
    try {
        const { id } = req.params;

        // Update the villa's approval status
        const approvedVilla = await VillaModel.findOneAndUpdate(
            { id: Number(id) },
            { isApprovedByAdmin: true },
            { new: true }
        );

        if (approvedVilla) {
            return res.json({
                success: true,
                message: 'Villa approved successfully',
                data: approvedVilla,
            });
        } else {
            return res.status(404).json({ success: false, message: 'Villa not found' });
        }
    } catch (error) {
        console.error('Error approving villa:', error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

const rejectVilla = async (req, res) => {
    try {
        const { id } = req.params;

        // Update the villa's approval status to false
        const rejectedVilla = await VillaModel.findOneAndUpdate(
            { id: Number(id) },
            { isApprovedByAdmin: false },
            { new: true }
        );

        if (rejectedVilla) {
            return res.json({
                success: true,
                message: 'Villa approval revoked',
                data: rejectedVilla,
            });
        } else {
            return res.status(404).json({ success: false, message: 'Villa not found' });
        }
    } catch (error) {
        console.error('Error rejecting villa:', error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

const deleteVilla = async (req, res) => {
    try {
        const deletedVilla = await VillaModel.findOneAndDelete({ id: req.body.id });
        if (deletedVilla) {
            res.json({
                success: true,
                message: `Villa with ID ${req.body.id} deleted successfully.`,
            });
        } else {
            res.status(404).json({
                success: false,
                message: "Villa not found.",
            });
        }
    } catch (error) {
        console.error("Error deleting Villa:", error);
        res.status(500).json({
            success: false,
            message: "An error occurred while deleting the Villa.",
        });
    }
};

const viewVilla = async (req, res) => {
    try {
        const { id } = req.params;

        // Ensure the ID is numeric
        if (isNaN(id)) {
            return res.status(400).json({ success: false, message: 'Invalid ID format' });
        }

        // Fetch villa by numeric ID
        const villa = await VillaModel.findOne({ id: Number(id) });

        if (!villa) {
            return res.status(404).json({ success: false, message: 'Villa not found' });
        }

        // Success response
        res.status(200).json({ success: true, data: villa });
    } catch (error) {
        console.error('Error fetching villa:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

export { 
    AddVilla, 
    getAllVillas, 
    getApprovedVillas,
    getPendingVillas,
    approveVilla,
    rejectVilla,
    UpdateVilla, 
    deleteVilla, 
    viewVilla 
};