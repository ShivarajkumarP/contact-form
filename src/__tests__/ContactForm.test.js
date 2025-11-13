import { render, fireEvent } from "@testing-library/svelte";
import ContactForm from "../App.svelte";

test("submits the form with correct values", async () => {
    const { getByPlaceholderText, getByText } = render(ContactForm);

    await fireEvent.input(getByPlaceholderText("Name"), { target: { value: "Shiv" } });
    await fireEvent.input(getByPlaceholderText("Email"), { target: { value: "shiv@test.com" } });
    await fireEvent.input(getByPlaceholderText("Message"), { target: { value: "Hello there!" } });

    global.alert = vi.fn();
    await fireEvent.click(getByText("Send"));

    expect(global.alert).toHaveBeenCalledWith(
        "Message from Shiv (shiv@test.com): Hello there!"
    );
});
