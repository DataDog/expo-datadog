/*
 * Unless explicitly stated otherwise all files in this repository are licensed under the Apache License Version 2.0.
 * This product includes software developed at Datadog (https://www.datadoghq.com/).
 * Copyright 2016-Present Datadog, Inc.
 */

import { execFileSync } from "child_process";

import { IOS_SOURCEMAP_FILE_EXPORT } from "../common/exports";

/**
 * Runs the export line in bash and returns the resulting SOURCEMAP_FILE.
 */
const resolveSourcemapFile = (env: Record<string, string>) =>
  execFileSync(
    "bash",
    ["-c", `${IOS_SOURCEMAP_FILE_EXPORT}\nprintf %s "$SOURCEMAP_FILE"`],
    { env: { PATH: process.env.PATH ?? "", ...env } }
  ).toString();

describe("IOS_SOURCEMAP_FILE_EXPORT", () => {
  it("defaults to the derived files directory", () => {
    expect(resolveSourcemapFile({ DERIVED_FILE_DIR: "/derived" })).toBe(
      "/derived/main.jsbundle.map"
    );
  });

  it("defaults to the derived files directory when SOURCEMAP_FILE is empty", () => {
    expect(
      resolveSourcemapFile({ DERIVED_FILE_DIR: "/derived", SOURCEMAP_FILE: "" })
    ).toBe("/derived/main.jsbundle.map");
  });

  it("keeps a SOURCEMAP_FILE that is already set, for instance by EAS Build", () => {
    expect(
      resolveSourcemapFile({
        DERIVED_FILE_DIR: "/derived",
        SOURCEMAP_FILE: "/eas/observe-source-maps/main.jsbundle.map",
      })
    ).toBe("/eas/observe-source-maps/main.jsbundle.map");
  });
});
