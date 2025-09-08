import { createOutputChannelLogger, createDualLogger } from "../../../utils/outputChannelLogger"
import * as vscode from "vscode"
import { Package } from "../../../shared/package"

export class LoggerService {
	private static instance: LoggerService
	private actualLogger: any
	private wrappedLogger: any

	private constructor() {
		this.actualLogger = null
		this.wrappedLogger = this.createWrappedLogger()
	}

	private createWrappedLogger() {
		// Create a function that can be called directly and also has methods
		const loggerFunction = (...args: any[]) => {
			if (this.actualLogger) {
				this.actualLogger(...args)
			}
		}

		// Add the required methods for OpenAI client
		loggerFunction.error = (...args: any[]) => {
			if (this.actualLogger) {
				this.actualLogger(`ERROR: ${args[0]}`, ...args.slice(1))
			}
		}

		loggerFunction.warn = (...args: any[]) => {
			if (this.actualLogger) {
				this.actualLogger(`WARN: ${args[0]}`, ...args.slice(1))
			}
		}

		loggerFunction.info = (...args: any[]) => {
			if (this.actualLogger) {
				this.actualLogger(`INFO: ${args[0]}`, ...args.slice(1))
			}
		}

		loggerFunction.debug = (...args: any[]) => {
			if (this.actualLogger) {
				this.actualLogger(`DEBUG: ${args[0]}`, ...args.slice(1))
			}
		}

		return loggerFunction
	}

	static getInstance(): LoggerService {
		if (!LoggerService.instance) {
			LoggerService.instance = new LoggerService()
		}
		return LoggerService.instance
	}

	getLogger() {
		return this.wrappedLogger
	}

	setLogger(logger: any) {
		this.actualLogger = logger
	}
}
