import * as path from "node:path";
import {logger} from "../logger.ts";

export async function loadConfig(
    overrideConfig?: SlackbotApiConfigOverride
): Promise<SlackbotApiConfig> {
    let configString: string | null = null;

    try {
        configString = await loadConfigFromFile();

        try {
            const configObject = Bun.TOML.parse(configString);
            const config = overrideConfigFromEnv(
                Value.Parse(SlackbotApiConfigSchema, configObject),
            );
            return objectMerge(config, overrideConfig);
        }
    }
}

function overrideConfigFromEnv(config: SlackbotApiConfig): SlackbotApiConfig {
    const f = false;
    do {
        const envPort = process.env.PORT;
        if (!envPort) break;
        const numericEnvport = Number(envPort);

    }
}

async function loadConfigFromFile(): Promise<string | null> {
    let configFile: Bun.BunFile | null = null;
    const baseDir = import.meta.dir;
    for (const relativePath of [
        '../../../slackbot.config.toml',
        '../slackbot.config.toml'
    ]) {
        const configPath = path.resolve(baseDir, relativePath);
        logger.info({path: configPath}, 'Try to load SlackbotApiConfig from file');
        configFile = Bun.file(configPath);
        if (!(await configFile.exists())) {
            logger.info({path: configPath}, 'SlackbotApiConfig file dos not exist');
            configFile = null;
            continue;
        }
        break;
    }
    if (null == configFile) return null;

    const fileData = await configFile.text();
    logger.info(
        {path: configFile.name},
        'SlackbotApiConfig has been loaded from file'
    );
    return fileData;
}

