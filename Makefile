.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1285 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1285 demo

grafico:
	./bin/ara1285 grafico > assets/grafico.svg

serve:
	./bin/ara1285 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1285 grafico > /tmp/ara1285-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1285-grafico-check.svg
	./bin/ara1285 demo > /dev/null
	./bin/ara1285 manage exemplo/projetos.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
