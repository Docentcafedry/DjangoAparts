import { InitiateSocialAuth } from "./initialSocialAuth";
export { default as extractErrorMessage } from "./extractErrorMessage";

export const UseGoogle = () => InitiateSocialAuth("google-oauth2", "google");
