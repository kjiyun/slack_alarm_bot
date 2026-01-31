import App from "@slack/bolt";

export class SupportApp {
    static _inst: SupportApp;
    static async start(): Promise<void> {
        // const config = await loadConfig();
        const slackApp = new App({
            token: p
        })
    }
}