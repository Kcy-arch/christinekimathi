import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectImages } from "@/components/Lightbox";

describe("Project image viewer", () => {
  it("opens the selected visual, cycles with arrows and restores focus on escape", async () => {
    render(<ProjectImages title="Luma House" images={["/dark.jpg", "/green.jpg"]} />);
    const thumbnail = screen.getByRole("button", { name: "Expand Luma House visual 2" });
    fireEvent.click(thumbnail);
    expect(screen.getByRole("dialog")).toBeTruthy();
    expect(screen.getByRole("img", { name: "Luma House — visual 2" }).getAttribute("src")).toBe("/green.jpg");
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "ArrowRight" });
    expect(screen.getByRole("img", { name: "Luma House — visual 1" }).getAttribute("src")).toBe("/dark.jpg");
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "ArrowLeft" });
    expect(screen.getByRole("img", { name: "Luma House — visual 2" }).getAttribute("src")).toBe("/green.jpg");
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(document.activeElement).toBe(thumbnail));
  });
});