
package com.job.jobtrack.exceptions;

public class ResourceNotFoundException extends RuntimeException {

    // Passes the error message to the parent RuntimeException class.
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
