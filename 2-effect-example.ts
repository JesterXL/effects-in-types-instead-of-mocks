type LogMessage = unknown

const log = (value:unknown):LogMessage => {
    console.log(value)
    return value
}

export const greet = (name:string):[string, LogMessage] => {
    const greeting = `Hello ${name}!`
    const message = log(greeting)
    return [greeting, message]
}

