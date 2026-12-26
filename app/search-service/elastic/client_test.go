package elastic

import (
	"encoding/json"
	"testing"
)

func TestSearchResultJSON(t *testing.T) {
	r := SearchResult{
		Products: []map[string]any{{"name": "Mechanical Keyboard"}},
		Total:    1,
	}

	b, err := json.Marshal(r)
	if err != nil {
		t.Fatal(err)
	}

	var got map[string]any
	if err := json.Unmarshal(b, &got); err != nil {
		t.Fatal(err)
	}

	if got["total"] != float64(1) {
		t.Errorf("total field wrong: %v", got["total"])
	}
	if _, ok := got["products"]; !ok {
		t.Errorf("products field missing: %v", got)
	}
}
