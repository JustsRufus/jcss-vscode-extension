const vscode = require('vscode');

function activate(context) {

    const provider = vscode.languages.registerCompletionItemProvider(
        'jcss',
        {
            provideCompletionItems(document, position) {

                const items = [];

                const properties = [
                    "dimention",
                    "axe",
                    "text",
                    "function",
                    "background",
                    "background-image",
                    "display",
                    "gap",
                    "padding",
                    "margin",
                    "font-family",
                    "font-size",
                    "font-weight",
                    "transition"
                ];

                properties.forEach(p => {

                    const item = new vscode.CompletionItem(
                        p,
                        vscode.CompletionItemKind.Property
                    );

                    item.insertText = p + ": ";
                    item.detail = "JCSS property";

                    items.push(item);

                });

                const directives = [
                    "@page",
                    "@function",
                    "@style",
                    "@script",
                    "@import",
                    "@drc"
                ];

                directives.forEach(d => {

                    const item = new vscode.CompletionItem(
                        d,
                        vscode.CompletionItemKind.Keyword
                    );

                    item.insertText = d;

                    items.push(item);

                });

                return items;

            }
        },
        '@', ':'
    );

    context.subscriptions.push(provider);
}

function deactivate() {}

module.exports = {
    activate,
    deactivate
};