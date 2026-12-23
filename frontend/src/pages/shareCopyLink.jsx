import React, { useState } from 'react';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

const ShareCopyLink = ({ meetingUrl }) => {

    const [openSnackbar, setOpenSnackbar] = useState(false);

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(meetingUrl);
            setOpenSnackbar(true);
        } catch (error) {
            console.error("Failed to copy link:", error);
        }
    };

    return (
        <>
            <div className="shareLinkBox">
                <span>{meetingUrl}</span>

                <Button
                    variant="contained"
                    onClick={handleCopyLink}
                    disabled={!meetingUrl}
                >
                    Copy Link
                </Button>
            </div>

            <Snackbar
                open={openSnackbar}
                autoHideDuration={3000}
                onClose={() => setOpenSnackbar(false)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert
                    onClose={() => setOpenSnackbar(false)}
                    severity="success"
                    variant="filled"
                    sx={{ width: '100%' }}
                >
                    Meeting link copied to clipboard!
                </Alert>
            </Snackbar>
        </>
    );
};

export default ShareCopyLink;