import ErrorHandler from "../error/error.js";
import Reservation from "../models/reservationSchema.js";

export const sendReservation = async (req, res, next) => {

    const { firstName, lastName, email, phoneNumber, time, date } = req.body;
    if (!firstName || !lastName || !email || !phoneNumber || !time || !date) {
        return next(new ErrorHandler("Please fill all the fields", 400));
    }

    try {
        const reservation = await Reservation.create({
            firstName,
            lastName,
            email,
            phoneNumber,
            time,
            date
        });

        return res.status(200).json({
            success: true,
            message: "Reservation created successfully",
            reservation
        });
    } catch (error) {
        
      if(error.name === "ValidationError"){
        const validationErrors = Object.values(error.errors).map(err => err.message);
        return next(new ErrorHandler(validationErrors.join(", "), 400));
        
      }
}
};