import { body } from "express-validator";

const makeNameValidator = () =>
  body("name")
    .exists()
    .withMessage("Name is required")
    .bail()
    .isString()
    .withMessage("Name can only be string")
    .bail()
    .notEmpty()
    .withMessage("Name cannot be empty");

const makeProfilePictureURLValidator = () =>
  body("profilePictureURL")
    .optional()
    .isString()
    .withMessage("Profile Picture Link can only be string");

export const createUser = [makeNameValidator(), makeProfilePictureURLValidator()];
