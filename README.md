# Spinner Poster Template

Printable scientific poster template inspired by children's spinner books, sized for A0 print, and distributed through GitHub as editable PowerPoint files.

This repository contains:
- The **poster** as an A0 (841 × 1189 mm) PowerPoint file, duplicated from the original conference poster.
- A companion **A0 spinner wheel** in PowerPoint — a printable wheel that maps to the poster's sections, with a cut-out arrow you mount at the center with a paper fastener (brad).

## What's included

```text
spinnerPoster/
├── README.md
├── LICENSE
├── poster/
│   ├── poster-A0.pptx      # Poster, print-ready A0 (841 x 1189 mm)
│   ├── poster-A0.pdf       # PDF export for reliable printing
│   └── figures/
├── spinner/
│   ├── spinner-A0-wheel.pptx  # Spinner companion, same A0 page size as the poster
│   ├── spinner-A0-wheel.pdf   # PDF export for printing
│   ├── make_wheel.py          # Regenerates the wheel artwork (matplotlib)
│   └── build_spinner.js       # Regenerates the spinner slide (pptxgenjs)
└── editable-source/
    ├── poster-master.pptx     # Same as poster/poster-A0.pptx — kept here for the "editable source" convention
    └── spinner-master.pptx    # Same as spinner/spinner-A0-wheel.pptx
```

## Print sizes

Both files use the exact ISO A0 portrait page size (841 × 1189 mm / 33.11 × 46.81 in), so they print at true scale from PowerPoint without rescaling.

## How to edit

- Open `poster/poster-A0.pptx` or `spinner/spinner-A0-wheel.pptx` in PowerPoint (or free alternatives: LibreOffice Impress, Google Slides).
- Edit text directly — titles, section headings, legend labels, and body text are native PowerPoint text boxes.
- The wheel graphic itself (`spinner/wheel.png`) is a flattened image for print reliability. To change its colors or section labels, edit `spinner/make_wheel.py` and re-run it (requires Python + matplotlib), or edit the PNG in any image editor.

## How to export a PDF

In PowerPoint: File → Export → Create PDF/XPS. Or from the command line with LibreOffice:

```bash
soffice --headless --convert-to pdf poster/poster-A0.pptx
soffice --headless --convert-to pdf spinner/spinner-A0-wheel.pptx
```

## How to assemble the spinner

1. Print `spinner/spinner-A0-wheel.pptx` (or the PDF) at A0, ideally on heavier stock.
2. Cut out the arrow shape from the dashed guide box.
3. Punch a small hole at the marked point on the arrow's base.
4. Push a paper fastener (brad) through the arrow and into the wheel's center dot so the arrow can spin freely.
5. Spin the arrow — the section it lands on is the next part of the poster to read.

## Design rules

- The poster is fully understandable without the spinner — the spinner is a playful navigation aid, not a requirement.
- Each spinner segment maps to exactly one poster section (color-coded in the "Section key" legend).

## Repository structure

See "What's included" above.

## License

MIT — see [LICENSE](LICENSE).

## Credits

Poster content: Gabriel Castrillon, Pietro Marcolongo, Urmi Bhattacharyya, Samira M. Epp, Antonia Bose, Stephan Kaczmarz, Gabriel Hoffmann, Daniel Rückert, Christine Preibisch, Valentin Riedl.
