# Network

The looping dashboard pieces, all on one 5s cycle (`duration-why-cycle`):

- Points: 12 markers pop to 1.15 then settle (at 12%/16%, `ease-draw`), leave at 84-90% (`ease-close`), 60ms apart.
- Lines: 16 orange dashed lines (`4 4`) fade in at 30-40%, out at 82-87%, 30ms apart, while their dashes flow 8px per 0.8s.
- Boxes: the idle outline icon swaps to an ink box that scales open from its top-right corner (12-32%, `ease-open`), holds, fades (62-70%, `ease-exit`); a brand ring pulses at 8% and 58%. Box delays 0 / 0.8 / 0.4s.
- Check: lands at 80% with a 1.15 overshoot.
