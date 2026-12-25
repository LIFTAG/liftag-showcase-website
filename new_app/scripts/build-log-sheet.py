"""Builds the workout log spreadsheets in public/downloads/ (English and Slovak).

    pip install openpyxl
    python scripts/build-log-sheet.py

Two sheets: a log with one row per set, and a summary per exercise. Only
functions that Excel 2007+, Google Sheets and LibreOffice share are used, and
the results of the example rows are stored so phone previews show them too.
"""
import re
import zipfile
from datetime import date
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

OUT = Path(__file__).resolve().parent.parent / "public" / "downloads"
FIRST, SETS = 6, 1000
LAST = FIRST + SETS - 1
SUMMARY_FIRST, SUMMARY_ROWS = 5, 20

# date, workout, exercise index, set number, weight, reps, note
EXAMPLE = [
    (date(2027, 1, 4), 0, 1, 25, 12), (date(2027, 1, 4), 0, 2, 25, 11), (date(2027, 1, 4), 0, 3, 25, 10),
    (date(2027, 1, 4), 1, 1, 35, 12), (date(2027, 1, 4), 1, 2, 35, 12), (date(2027, 1, 4), 1, 3, 35, 13),
]

COPY = {
    "en": {
        "log": "Log", "summary": "Summary", "title": "Workout log",
        "how": "Fill in columns A to F and H, one row per set. Leave warm-up sets out. Use kg or lb, but not both. Column G fills itself in.",
        "example": "Rows 6 to 11 are an example. Type over them.",
        "head": ["Date", "Workout", "Exercise", "Set", "Weight", "Reps", "Est. 1RM", "Note"],
        "formula": "Est. 1RM uses the Epley formula: weight × (1 + reps ÷ 30). It is most useful for sets of up to 10 reps.",
        "summary_title": "Summary by exercise",
        "summary_how": "Type an exercise in column A exactly as you wrote it in the log. The other columns fill themselves in.",
        "summary_head": ["Exercise", "Sets", "Heaviest weight", "Best est. 1RM", "Total weight lifted", "Last trained"],
        "exercises": ["Chest press", "Lat pulldown"], "workout": "Day A", "notes": ["Seat 4", "Add weight next time"],
        "date": "d mmm yyyy", "footer": "Free workout tracker for iPhone and Android: https://liftag.fit",
    },
    "sk": {
        "log": "Denník", "summary": "Prehľad", "title": "Tréningový denník",
        "how": "Vypĺňaj stĺpce A až F a H, jeden riadok na sériu. Rozcvičovacie série vynechaj. Používaj kg alebo lb, nie oboje. Stĺpec G sa doplní sám.",
        "example": "Riadky 6 až 11 sú príklad. Prepíš ich vlastnými údajmi.",
        "head": ["Dátum", "Tréning", "Cvik", "Séria", "Váha", "Opakovania", "Odhad 1RM", "Poznámka"],
        "formula": "Odhad 1RM (maximum na jedno opakovanie) počíta Epleyho vzorec: váha × (1 + opakovania ÷ 30). Najviac sa hodí na série do 10 opakovaní.",
        "summary_title": "Prehľad podľa cvikov",
        "summary_how": "Do stĺpca A napíš cvik presne tak, ako ho máš v denníku. Ostatné stĺpce sa doplnia samy.",
        "summary_head": ["Cvik", "Série", "Najťažšia váha", "Najlepší odhad 1RM", "Celková zdvihnutá váha", "Naposledy"],
        "exercises": ["Tlaky na hrudník", "Horná kladka"], "workout": "Deň A", "notes": ["Sedadlo 4", "Nabudúce pridať"],
        "date": "d. m. yyyy", "footer": "Bezplatný tréningový denník pre iPhone a Android: https://liftag.fit",
    },
}

FONT = "Arial"
LINE = Border(bottom=Side(style="thin", color="D0D0D0"))
HEAD = PatternFill("solid", fgColor="1A1A1A")
INPUT = PatternFill("solid", fgColor="FFFFF0")


def text(cell, value, size=10, bold=False, color="111111", wrap=False):
    cell.value = value
    cell.font = Font(name=FONT, size=size, bold=bold, color=color)
    cell.alignment = Alignment(vertical="center", wrap_text=wrap)


def header(sheet, row, labels):
    for column, label in enumerate(labels, 1):
        cell = sheet.cell(row, column)
        text(cell, label, bold=True, color="FFFFFF", wrap=True)
        cell.fill = HEAD
    sheet.row_dimensions[row].height = 30


def estimate(weight, reps):
    return round(weight if reps == 1 else weight * (1 + reps / 30), 1)


def build(lang):
    copy = COPY[lang]
    book = Workbook()
    book.properties.creator = "LIFTAG"
    book.properties.title = copy["title"]
    log = book.active
    log.title = copy["log"]
    results = {copy["log"]: {}, copy["summary"]: {}}

    text(log["A1"], copy["title"], 16, True)
    for row, value in ((2, copy["how"]), (3, copy["example"]), (4, copy["formula"])):
        text(log.cell(row, 1), value, color="444444")
    header(log, FIRST - 1, copy["head"])
    for offset in range(SETS):
        row = FIRST + offset
        for column in range(1, 9):
            cell = log.cell(row, column)
            cell.font = Font(name=FONT, size=10)
            cell.border = LINE
            if column != 7:
                cell.fill = INPUT
        log.cell(row, 1).number_format = copy["date"]
        log.cell(row, 1).alignment = Alignment(horizontal="left")
        log.cell(row, 5).number_format = "General"
        log.cell(row, 7).number_format = "0.0"
        log.cell(row, 7).value = f'=IF(AND(ISNUMBER(E{row}),ISNUMBER(F{row})),IF(F{row}=1,E{row},ROUND(E{row}*(1+F{row}/30),1)),"")'
        results[copy["log"]][f"G{row}"] = ""
    for offset, (day, exercise, number, weight, reps) in enumerate(EXAMPLE):
        row = FIRST + offset
        note = copy["notes"][exercise] if number == (1 if exercise == 0 else 3) else None
        for column, value in enumerate((day, copy["workout"], copy["exercises"][exercise], number, weight, reps), 1):
            log.cell(row, column).value = value
        log.cell(row, 8).value = note
        results[copy["log"]][f"G{row}"] = estimate(weight, reps)
    positive = DataValidation(type="decimal", operator="greaterThanOrEqual", formula1="0", allow_blank=True)
    log.add_data_validation(positive)
    positive.add(f"D{FIRST}:F{LAST}")
    for column, width in zip("ABCDEFGH", (13, 16, 30, 8, 10, 12, 12, 34)):
        log.column_dimensions[column].width = width
    log.freeze_panes = f"A{FIRST}"
    log.sheet_view.showGridLines = False
    log.print_title_rows = f"{FIRST - 1}:{FIRST - 1}"

    summary = book.create_sheet(copy["summary"])
    text(summary["A1"], copy["summary_title"], 16, True)
    text(summary["A2"], copy["summary_how"], color="444444")
    header(summary, SUMMARY_FIRST - 1, copy["summary_head"])
    ref = {name: f"'{copy['log']}'!${name}${FIRST}:${name}${LAST}" for name in "ACEF"}
    for offset in range(SUMMARY_ROWS):
        row = SUMMARY_FIRST + offset
        match = f"({ref['C']}=$A{row})"
        formulas = {
            "B": f"COUNTIF({ref['C']},$A{row})",
            "C": f"SUMPRODUCT(MAX({match}*{ref['E']}))",
            "D": f"ROUND(SUMPRODUCT(MAX({match}*{ref['E']}*(1+({ref['F']}>1)*{ref['F']}/30))),1)",
            "E": f"SUMPRODUCT({match}*{ref['E']}*{ref['F']})",
            "F": f"SUMPRODUCT(MAX({match}*{ref['A']}))",
        }
        text(summary.cell(row, 1), copy["exercises"][offset] if offset < len(copy["exercises"]) else None)
        summary.cell(row, 1).fill = INPUT
        for column, formula in formulas.items():
            cell = summary[f"{column}{row}"]
            text(cell, f'=IF($A{row}="","",IF(COUNTIF({ref["C"]},$A{row})=0,"–",{formula}))')
            cell.alignment = Alignment(horizontal="left")
            results[copy["summary"]][f"{column}{row}"] = ""
        summary[f"C{row}"].number_format = summary[f"D{row}"].number_format = "General"
        summary[f"E{row}"].number_format = "#,##0"
        summary[f"F{row}"].number_format = copy["date"]
        for column in "ABCDEF":
            summary[f"{column}{row}"].border = LINE
        if offset < len(copy["exercises"]):
            sets = [item for item in EXAMPLE if item[1] == offset]
            results[copy["summary"]].update({
                f"B{row}": len(sets), f"C{row}": max(item[3] for item in sets),
                f"D{row}": max(estimate(item[3], item[4]) for item in sets),
                f"E{row}": sum(item[3] * item[4] for item in sets),
                f"F{row}": (max(item[0] for item in sets) - date(1899, 12, 30)).days,
            })
    text(summary.cell(SUMMARY_FIRST + SUMMARY_ROWS + 1, 1), copy["footer"], color="444444")
    for column, width in zip("ABCDEF", (32, 9, 18, 20, 24, 16)):
        summary.column_dimensions[column].width = width
    summary.freeze_panes = f"A{SUMMARY_FIRST}"
    summary.sheet_view.showGridLines = False

    path = OUT / f"workout-log-{lang}.xlsx"
    book.save(path)
    store_results(path, [results[copy["log"]], results[copy["summary"]]])
    return path


def store_results(path, sheets):
    """openpyxl writes formulas without their results; add the known ones."""
    with zipfile.ZipFile(path) as source:
        parts = {name: source.read(name) for name in source.namelist()}
    for index, values in enumerate(sheets, 1):
        name = f"xl/worksheets/sheet{index}.xml"

        def fill(match):
            value = values[match["ref"]]
            kind = "" if isinstance(value, (int, float)) else ' t="str"'
            return f'<c r="{match["ref"]}"{match["style"]}{kind}><f>{match["formula"]}</f><v>{value}</v></c>'

        xml, count = re.subn(
            r'<c r="(?P<ref>[A-Z]+\d+)"(?P<style>(?: s="\d+")?)><f>(?P<formula>.*?)</f><v\s*/?>(?:</v>)?</c>', fill, parts[name].decode("utf8"))
        assert count == len(values), (name, count, len(values))
        parts[name] = xml.encode("utf8")
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as target:
        for name, data in parts.items():
            target.writestr(name, data)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for language in COPY:
        print(build(language))
