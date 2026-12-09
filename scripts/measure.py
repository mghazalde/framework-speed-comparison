#!/usr/bin/env python3
"""Time a test-suite command over repeated runs and record the results.

Runs the command --warmup times (untimed), then --reps times (timed), and
merges the result into a JSON file that scripts/update_readme.py consumes.

Usage:
    python scripts/measure.py --suite selenium --label "Selenium (pytest)" \
        --stack "Python + Selenium 4 + pytest" --reps 3 --warmup 1 \
        --clean-dir allure-results --workdir selenium -- python -m pytest
"""
import argparse
import json
import os
import platform
import shutil
import statistics
import subprocess
import sys
import time


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--suite", required=True, help="Suite key, e.g. selenium")
    parser.add_argument("--label", required=True, help="Display name, e.g. Selenium (pytest)")
    parser.add_argument("--stack", required=True, help="Stack column, e.g. Python + Selenium 4")
    parser.add_argument("--reps", type=int, default=3, help="Timed repetitions")
    parser.add_argument("--warmup", type=int, default=1, help="Untimed warm-up runs")
    parser.add_argument("--out", default="timings.json", help="JSON output file")
    parser.add_argument("--workdir", default=".", help="Directory the command runs in")
    parser.add_argument(
        "--clean-dir",
        default=None,
        help="Directory (relative to --workdir) deleted before every run, "
        "e.g. the Allure results dir, so only the last run's results remain",
    )
    parser.add_argument("cmd", nargs=argparse.REMAINDER, help="Command after --")
    args = parser.parse_args()

    cmd = args.cmd
    if cmd and cmd[0] == "--":
        cmd = cmd[1:]
    if not cmd:
        parser.error("no command given (put it after --)")

    def run_once():
        if args.clean_dir:
            shutil.rmtree(os.path.join(args.workdir, args.clean_dir), ignore_errors=True)
        return subprocess.run(cmd, cwd=args.workdir).returncode

    for i in range(args.warmup):
        print(f"[{args.suite}] warm-up run {i + 1}/{args.warmup}", flush=True)
        rc = run_once()
        if rc != 0:
            print(f"[{args.suite}] warm-up run failed (exit {rc})", flush=True)
            sys.exit(1)

    runs = []
    for i in range(args.reps):
        print(f"[{args.suite}] timed run {i + 1}/{args.reps}", flush=True)
        start = time.perf_counter()
        rc = run_once()
        elapsed = time.perf_counter() - start
        if rc != 0:
            print(f"[{args.suite}] timed run failed (exit {rc})", flush=True)
            sys.exit(1)
        runs.append(round(elapsed, 1))
        print(f"[{args.suite}] run {i + 1}: {elapsed:.1f}s", flush=True)

    data = {"suites": {}}
    if os.path.exists(args.out):
        with open(args.out, encoding="utf-8") as fh:
            data = json.load(fh)
        data.setdefault("suites", {})
    data["suites"][args.suite] = {
        "label": args.label,
        "stack": args.stack,
        "runs": runs,
        "median": round(statistics.median(runs), 1),
        "status": "passed",
    }
    data["repetitions"] = args.reps
    data["warmup_runs"] = args.warmup
    data["measured_at"] = time.strftime("%Y-%m-%d %H:%M UTC", time.gmtime())
    data["runner"] = os.environ.get("RUNNER_DESCRIPTION", platform.platform())
    with open(args.out, "w", encoding="utf-8") as fh:
        json.dump(data, fh, indent=2)
        fh.write("\n")
    median = data["suites"][args.suite]["median"]
    print(f"[{args.suite}] median {median}s -> {args.out}", flush=True)


if __name__ == "__main__":
    main()
