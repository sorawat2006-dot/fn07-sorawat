import { Button, MenuItem, Select, TextField } from "@mui/material";
import DateReserve from "@/components/DateReserve";

export default function BookingPage() {
  return (
    <main className="flex w-full flex-col items-center space-y-4 p-5">
      <h1 className="text-2xl font-bold">Venue Booking</h1>

      <TextField
        variant="standard"
        name="Name-Lastname"
        label="Name-Lastname"
      />

      <TextField
        variant="standard"
        name="Contact-Number"
        label="Contact-Number"
      />

      <Select variant="standard" id="venue" name="venue" defaultValue="">
        <MenuItem value="The Bloom Pavilion">The Bloom Pavilion</MenuItem>
        <MenuItem value="Spark Space">Spark Space</MenuItem>
        <MenuItem value="The Grand Table">The Grand Table</MenuItem>
      </Select>

      <DateReserve />

      <Button variant="contained" name="Book Venue">
        Book Venue
      </Button>
    </main>
  );
}