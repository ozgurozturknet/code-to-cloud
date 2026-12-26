package models

import (
	"encoding/json"
	"testing"
)

func TestProductJSONRoundTrip(t *testing.T) {
	p := Product{ID: "1", Name: "Mechanical Keyboard", Price: 129.99, Stock: 60, Category: "Electronics"}

	b, err := json.Marshal(p)
	if err != nil {
		t.Fatal(err)
	}

	var got map[string]any
	if err := json.Unmarshal(b, &got); err != nil {
		t.Fatal(err)
	}

	if got["name"] != "Mechanical Keyboard" || got["price"] != 129.99 || got["category"] != "Electronics" {
		t.Errorf("unexpected JSON: %v", got)
	}
}
