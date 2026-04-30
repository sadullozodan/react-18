import Button from '@mui/material/Button';

export default function DisableElevation() {
  return (
    <Button variant="contained" sx={{ bgcolor: '#FCD54C' ,color: 'black' }} disableElevation>
      Disable elevation
    </Button>
  );
}