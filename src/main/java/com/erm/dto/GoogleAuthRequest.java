package com.erm.dto;

public class GoogleAuthRequest {

    /** The access token returned by Google OAuth popup (from @react-oauth/google) */
    private String credential;

    public String getCredential() {
        return credential;
    }

    public void setCredential(String credential) {
        this.credential = credential;
    }
}
